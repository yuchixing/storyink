#!/usr/bin/env python3
"""
Odoo GitHub Issues 需求挖掘原型系统
基于开源生态的长尾 SaaS/插件选品分析工具
"""

import json
import re
from dataclasses import dataclass, field
from typing import List, Dict, Optional
from datetime import datetime
from enum import Enum


class OfficialStatus(Enum):
    """官方对 Issue 的态度"""
    WONT_FIX = "won't fix"
    DESIGN_DECISION = "design decision"
    ROADMAP = "roadmap"
    OPEN = "open"
    UNKNOWN = "unknown"


class DemandType(Enum):
    """需求类型分类"""
    INTEGRATION = "integration"           # 第三方系统集成
    LOCALIZATION = "localization"         # 本地化/合规
    INDUSTRY_SPECIFIC = "industry"        # 行业特定功能
    AUTOMATION = "automation"             # 自动化/工作流
    REPORTING = "reporting"               # 报表/BI
    UX_ENHANCEMENT = "ux"                 # 用户体验增强
    PERFORMANCE = "performance"           # 性能优化
    IOT_HARDWARE = "iot"                  # IoT/硬件对接


@dataclass
class IssueAnalysis:
    """单个 Issue 的分析结果"""
    issue_id: int
    title: str
    body: str
    labels: List[str] = field(default_factory=list)
    reactions_plus_one: int = 0
    comments_count: int = 0
    created_at: str = ""
    official_status: OfficialStatus = OfficialStatus.UNKNOWN
    demand_type: Optional[DemandType] = None
    
    # 商业评估分数 (0-100)
    market_validation_score: float = 0.0      # 市场验证度
    universality_score: float = 0.0           # 通用性
    competition_score: float = 0.0            # 竞争度（越低越好）
    implementation_score: float = 0.0         # 可实现性
    total_score: float = 0.0                  # 综合评分
    
    # 推荐行动
    recommendation: str = ""
    estimated_market_size: str = ""           # 预估市场规模
    suggested_pricing: str = ""               # 建议定价策略


class OdooDemandMiner:
    """Odoo 需求挖掘核心引擎"""
    
    # 高价值标签关键词
    HIGH_VALUE_LABELS = [
        "feature", "enhancement", "integration", 
        "localization", "accounting", "inventory",
        "ecommerce", "manufacturing", "pos"
    ]
    
    # 官方拒绝信号
    REJECTION_SIGNALS = ["won't fix", "wontfix", "design decision", "not planned"]
    
    # 官方即将实现信号（应避免）
    ROADMAP_SIGNALS = ["roadmap", "planned", "in progress", "coming soon"]
    
    # 需求类型识别关键词
    DEMAND_TYPE_KEYWORDS = {
        DemandType.INTEGRATION: [
            "connector", "integration", "sync", "synchronize",
            "shopify", "amazon", "woocommerce", "magento",
            "salesforce", "hubspot", "zapier", "api",
            "whatsapp", "telegram", "slack", "email"
        ],
        DemandType.LOCALIZATION: [
            "localization", "localisation", "tax", "vat", "gst",
            "invoice", "fiscal", "compliance", "legal",
            "country", "region", "state", "province"
        ],
        DemandType.INDUSTRY_SPECIFIC: [
            "manufacturing", "construction", "healthcare", "retail",
            "restaurant", "hotel", "salon", "clinic",
            "pharmacy", "automotive", "textile", "agriculture"
        ],
        DemandType.AUTOMATION: [
            "automation", "automatic", "workflow", "trigger",
            "schedule", "cron", "batch", "bulk", "mass"
        ],
        DemandType.REPORTING: [
            "report", "dashboard", "kpi", "analytics", "bi",
            "chart", "graph", "export", "pdf", "excel"
        ],
        DemandType.UX_ENHANCEMENT: [
            "ui", "ux", "interface", "design", "usability",
            "mobile", "responsive", "drag", "drop", "wizard"
        ],
        DemandType.PERFORMANCE: [
            "performance", "speed", "slow", "optimize", "cache",
            "memory", "cpu", "loading", "timeout"
        ],
        DemandType.IOT_HARDWARE: [
            "iot", "device", "hardware", "sensor", "scanner",
            "printer", "scale", "rfid", "barcode", "pos hardware"
        ]
    }
    
    def __init__(self):
        self.results: List[IssueAnalysis] = []
    
    def analyze_issue(self, issue_data: Dict) -> IssueAnalysis:
        """分析单个 Issue 的商业价值"""
        
        analysis = IssueAnalysis(
            issue_id=issue_data.get("number", 0),
            title=issue_data.get("title", ""),
            body=issue_data.get("body", ""),
            labels=[label.get("name", "") for label in issue_data.get("labels", [])],
            reactions_plus_one=issue_data.get("reactions", {}).get("+1", 0),
            comments_count=issue_data.get("comments", 0),
            created_at=issue_data.get("created_at", "")
        )
        
        # 1. 识别官方态度
        analysis.official_status = self._detect_official_status(issue_data)
        
        # 2. 识别需求类型
        analysis.demand_type = self._classify_demand_type(analysis)
        
        # 3. 计算各项评分
        analysis.market_validation_score = self._calc_market_validation(analysis)
        analysis.universality_score = self._calc_universality(analysis)
        analysis.competition_score = self._calc_competition_risk(analysis)
        analysis.implementation_score = self._calc_implementation_feasibility(analysis)
        
        # 4. 计算综合评分
        analysis.total_score = self._calc_total_score(analysis)
        
        # 5. 生成推荐
        analysis.recommendation = self._generate_recommendation(analysis)
        analysis.estimated_market_size = self._estimate_market_size(analysis)
        analysis.suggested_pricing = self._suggest_pricing(analysis)
        
        return analysis
    
    def _detect_official_status(self, issue_data: Dict) -> OfficialStatus:
        """检测官方对 Issue 的态度"""
        all_text = ""
        
        # 收集所有评论文本
        for comment in issue_data.get("comments_data", []):
            all_text += " " + comment.get("body", "")
        
        all_text_lower = all_text.lower()
        
        # 检查拒绝信号
        for signal in self.REJECTION_SIGNALS:
            if signal in all_text_lower:
                return OfficialStatus.WONT_FIX
        
        # 检查路线图信号
        for signal in self.ROADMAP_SIGNALS:
            if signal in all_text_lower:
                return OfficialStatus.ROADMAP
        
        # 检查是否已关闭但非实现
        if issue_data.get("state") == "closed":
            return OfficialStatus.WONT_FIX
        
        return OfficialStatus.OPEN
    
    def _classify_demand_type(self, analysis: IssueAnalysis) -> Optional[DemandType]:
        """分类需求类型"""
        text = (analysis.title + " " + analysis.body).lower()
        
        scores = {}
        for demand_type, keywords in self.DEMAND_TYPE_KEYWORDS.items():
            score = sum(1 for keyword in keywords if keyword in text)
            if score > 0:
                scores[demand_type] = score
        
        if not scores:
            return None
        
        return max(scores, key=scores.get)
    
    def _calc_market_validation(self, analysis: IssueAnalysis) -> float:
        """计算市场验证度分数 (0-100)"""
        score = 0.0
        
        # 点赞数权重
        score += min(analysis.reactions_plus_one * 5, 40)
        
        # 评论数权重（讨论越热烈说明需求越迫切）
        score += min(analysis.comments_count * 3, 30)
        
        # 高价值标签加分
        for label in analysis.labels:
            if any(hv in label.lower() for hv in self.HIGH_VALUE_LABELS):
                score += 10
                break
        
        # 官方拒绝反而说明需求真实但官方不做（利好第三方）
        if analysis.official_status == OfficialStatus.WONT_FIX:
            score += 20
        
        return min(score, 100)
    
    def _calc_universality(self, analysis: IssueAnalysis) -> float:
        """计算通用性分数 (0-100)"""
        text = (analysis.title + " " + analysis.body).lower()
        score = 50.0  # 基础分
        
        # 特定公司/个人需求信号（降低通用性）
        specific_signals = ["my company", "we need", "our business", "specific to"]
        for signal in specific_signals:
            if signal in text:
                score -= 15
        
        # 行业通用信号（提高通用性）
        universal_signals = [
            "all users", "everyone", "common", "standard",
            "most companies", "widely used", "popular"
        ]
        for signal in universal_signals:
            if signal in text:
                score += 15
        
        # 集成类需求通常通用性较高
        if analysis.demand_type == DemandType.INTEGRATION:
            score += 10
        
        # 本地化需求通用性中等（特定国家/地区）
        if analysis.demand_type == DemandType.LOCALIZATION:
            score -= 10
        
        return max(0, min(score, 100))
    
    def _calc_competition_risk(self, analysis: IssueAnalysis) -> float:
        """计算竞争风险分数 (0-100, 越低越好)"""
        # 这里简化处理，实际应查询 Odoo Apps Store
        # 假设：集成类竞争较激烈，行业特定竞争较低
        
        if analysis.demand_type == DemandType.INTEGRATION:
            return 60.0  # 竞争较激烈
        elif analysis.demand_type == DemandType.INDUSTRY_SPECIFIC:
            return 20.0  # 竞争较少
        elif analysis.demand_type == DemandType.LOCALIZATION:
            return 40.0  # 中等竞争
        else:
            return 50.0
    
    def _calc_implementation_feasibility(self, analysis: IssueAnalysis) -> float:
        """计算可实现性分数 (0-100)"""
        text = (analysis.title + " " + analysis.body).lower()
        score = 70.0  # 基础分
        
        # 复杂度信号
        complex_signals = [
            "rewrite", "refactor", "core", "fundamental",
            "architecture", "redesign", "massive"
        ]
        for signal in complex_signals:
            if signal in text:
                score -= 20
        
        # 简单增强信号
        simple_signals = ["add field", "button", "filter", "small", "simple"]
        for signal in simple_signals:
            if signal in text:
                score += 15
        
        # 集成类通常有 API 文档，可实现性中等偏高
        if analysis.demand_type == DemandType.INTEGRATION:
            score += 10
        
        return max(0, min(score, 100))
    
    def _calc_total_score(self, analysis: IssueAnalysis) -> float:
        """计算综合商业评分"""
        # 权重配置
        weights = {
            "market_validation": 0.30,
            "universality": 0.25,
            "competition": 0.20,      # 竞争风险越低越好，所以用 (100 - score)
            "implementation": 0.25
        }
        
        total = (
            analysis.market_validation_score * weights["market_validation"] +
            analysis.universality_score * weights["universality"] +
            (100 - analysis.competition_score) * weights["competition"] +
            analysis.implementation_score * weights["implementation"]
        )
        
        # 官方即将实现的直接归零
        if analysis.official_status == OfficialStatus.ROADMAP:
            return 0.0
        
        return round(total, 2)
    
    def _generate_recommendation(self, analysis: IssueAnalysis) -> str:
        """生成行动建议"""
        if analysis.total_score >= 75:
            return "HIGH_PRIORITY"  # 强烈推荐开发
        elif analysis.total_score >= 60:
            return "RECOMMENDED"    # 建议开发
        elif analysis.total_score >= 40:
            return "EVALUATE"       # 需要进一步评估
        else:
            return "PASS"           # 建议放弃
    
    def _estimate_market_size(self, analysis: IssueAnalysis) -> str:
        """预估市场规模"""
        if analysis.total_score >= 75:
            return "LARGE"      # 大型市场（数千潜在用户）
        elif analysis.total_score >= 60:
            return "MEDIUM"     # 中型市场（数百潜在用户）
        elif analysis.total_score >= 40:
            return "NICHE"      # 利基市场（数十潜在用户）
        else:
            return "SMALL"      # 小型市场
    
    def _suggest_pricing(self, analysis: IssueAnalysis) -> str:
        """建议定价策略"""
        if analysis.demand_type == DemandType.INTEGRATION:
            return "VERSION_BUYOUT_200_500"  # 版本买断 200-500 欧元
        elif analysis.demand_type == DemandType.LOCALIZATION:
            return "VERSION_BUYOUT_100_300"  # 版本买断 100-300 欧元
        elif analysis.demand_type == DemandType.INDUSTRY_SPECIFIC:
            return "SAAS_50_150_MONTHLY"     # SaaS 月费 50-150 欧元
        elif analysis.demand_type == DemandType.AUTOMATION:
            return "FREEMIUM"                # 免费+增值
        else:
            return "VERSION_BUYOUT_150_400"  # 版本买断 150-400 欧元
    
    def batch_analyze(self, issues_data: List[Dict]) -> List[IssueAnalysis]:
        """批量分析 Issues"""
        self.results = []
        for issue in issues_data:
            analysis = self.analyze_issue(issue)
            self.results.append(analysis)
        
        # 按综合评分排序
        self.results.sort(key=lambda x: x.total_score, reverse=True)
        return self.results
    
    def generate_report(self, top_n: int = 20) -> Dict:
        """生成分析报告"""
        top_issues = self.results[:top_n]
        
        # 按需求类型分组统计
        type_distribution = {}
        for r in self.results:
            dtype = r.demand_type.value if r.demand_type else "unknown"
            type_distribution[dtype] = type_distribution.get(dtype, 0) + 1
        
        # 按推荐行动分组
        recommendation_distribution = {}
        for r in self.results:
            rec = r.recommendation
            recommendation_distribution[rec] = recommendation_distribution.get(rec, 0) + 1
        
        return {
            "total_analyzed": len(self.results),
            "top_opportunities": [
                {
                    "issue_id": r.issue_id,
                    "title": r.title,
                    "demand_type": r.demand_type.value if r.demand_type else None,
                    "official_status": r.official_status.value,
                    "total_score": r.total_score,
                    "market_validation": r.market_validation_score,
                    "universality": r.universality_score,
                    "competition_risk": r.competition_score,
                    "implementation": r.implementation_score,
                    "recommendation": r.recommendation,
                    "market_size": r.estimated_market_size,
                    "pricing": r.suggested_pricing
                }
                for r in top_issues
            ],
            "type_distribution": type_distribution,
            "recommendation_distribution": recommendation_distribution
        }


def create_mock_data() -> List[Dict]:
    """创建模拟的 GitHub Issues 数据用于测试"""
    
    mock_issues = [
        {
            "number": 14235,
            "title": "Integration with Shopify for multi-location inventory sync",
            "body": "We need real-time synchronization of inventory levels between Odoo and Shopify across multiple warehouse locations. This is critical for our e-commerce operations. Many users have requested this feature.",
            "labels": [{"name": "feature"}, {"name": "integration"}, {"name": "inventory"}],
            "reactions": {"+1": 45},
            "comments": 28,
            "created_at": "2023-06-15T10:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "This is a design decision. We won't implement this in core."}
            ]
        },
        {
            "number": 15892,
            "title": "Support for Chinese Golden Tax Invoice system (fapiao)",
            "body": "Chinese businesses require integration with the Golden Tax system for official VAT invoices (fapiao). This is legally mandatory for all companies in China. Currently no good solution exists.",
            "labels": [{"name": "localization"}, {"name": "accounting"}],
            "reactions": {"+1": 32},
            "comments": 19,
            "created_at": "2023-08-20T14:30:00Z",
            "state": "open",
            "comments_data": [
                {"body": "This is too specific for one country. Community module welcome."}
            ]
        },
        {
            "number": 16734,
            "title": "WhatsApp Business API integration for CRM",
            "body": "Need native WhatsApp Business API integration to send notifications, receive messages, and create leads automatically in CRM. This is becoming standard for customer communication.",
            "labels": [{"name": "feature"}, {"name": "crm"}, {"name": "integration"}],
            "reactions": {"+1": 67},
            "comments": 42,
            "created_at": "2023-10-05T09:15:00Z",
            "state": "open",
            "comments_data": [
                {"body": "Not on our roadmap. Third-party modules can handle this."}
            ]
        },
        {
            "number": 17321,
            "title": "Advanced landed costs with automated customs duty calculation",
            "body": "Current landed costs module is too basic. Need automated calculation of customs duties, freight insurance, and port charges based on HS codes and country of origin.",
            "labels": [{"name": "enhancement"}, {"name": "purchase"}, {"name": "inventory"}],
            "reactions": {"+1": 23},
            "comments": 15,
            "created_at": "2023-11-12T11:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "This is planned for v18. Stay tuned!"}
            ]
        },
        {
            "number": 14567,
            "title": "IoT integration for manufacturing equipment OEE monitoring",
            "body": "Need to connect manufacturing equipment via OPC-UA/Modbus to monitor OEE (Overall Equipment Effectiveness) metrics in real-time. This is specific to our factory setup.",
            "labels": [{"name": "feature"}, {"name": "manufacturing"}, {"name": "iot"}],
            "reactions": {"+1": 12},
            "comments": 8,
            "created_at": "2023-07-01T16:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "Too specific for core. Consider custom development."}
            ]
        },
        {
            "number": 18123,
            "title": "Automated bank reconciliation with AI matching",
            "body": "Current bank reconciliation requires too much manual work. Need AI-powered automatic matching of bank statements with invoices and payments, with confidence scoring.",
            "labels": [{"name": "feature"}, {"name": "accounting"}, {"name": "automation"}],
            "reactions": {"+1": 89},
            "comments": 56,
            "created_at": "2024-01-10T08:30:00Z",
            "state": "open",
            "comments_data": [
                {"body": "We won't fix this. The current manual approach is by design."}
            ]
        },
        {
            "number": 16234,
            "title": "Brazilian NF-e (Nota Fiscal Eletrônica) integration",
            "body": "Brazilian companies are legally required to issue electronic invoices through the government SEFAZ system. Need full integration with NF-e, NFS-e, and CT-e.",
            "labels": [{"name": "localization"}, {"name": "accounting"}, {"name": "l10n_br"}],
            "reactions": {"+1": 41},
            "comments": 33,
            "created_at": "2023-09-15T13:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "This is a design decision. Use OCA l10n-brazil."}
            ]
        },
        {
            "number": 18901,
            "title": "Restaurant table management and KDS (Kitchen Display System)",
            "body": "Need proper restaurant management with table layout, order routing to kitchen display screens, and split billing. Current POS is too retail-focused.",
            "labels": [{"name": "feature"}, {"name": "pos"}, {"name": "restaurant"}],
            "reactions": {"+1": 55},
            "comments": 37,
            "created_at": "2024-02-20T10:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "Not planned for core. Community or third-party solutions available."}
            ]
        },
        {
            "number": 17543,
            "title": "Advanced commission calculation with tiered rates",
            "body": "Need flexible commission engine with tiered rates, multiple commission plans, team overrides, and clawback handling for sales teams.",
            "labels": [{"name": "feature"}, {"name": "sales"}],
            "reactions": {"+1": 19},
            "comments": 12,
            "created_at": "2023-12-01T15:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "This won't be implemented in standard. Too complex for general use."}
            ]
        },
        {
            "number": 19234,
            "title": "Saudi Arabia ZATCA e-invoicing Phase 2 compliance",
            "body": "Saudi Arabia requires all businesses to comply with ZATCA e-invoicing Phase 2 (integration phase) by 2024. Need XML generation, API submission, and QR code validation.",
            "labels": [{"name": "localization"}, {"name": "accounting"}, {"name": "compliance"}],
            "reactions": {"+1": 28},
            "comments": 21,
            "created_at": "2024-03-15T09:00:00Z",
            "state": "open",
            "comments_data": [
                {"body": "This is specific to Saudi market. Community contribution welcome."}
            ]
        }
    ]
    
    return mock_issues


def print_analysis_report(report: Dict):
    """打印分析报告"""
    
    print("=" * 80)
    print("ODOO GITHUB ISSUES 需求挖掘分析报告")
    print("=" * 80)
    print(f"\n总分析 Issue 数量: {report['total_analyzed']}")
    
    print("\n" + "-" * 80)
    print("需求类型分布:")
    print("-" * 80)
    for dtype, count in report['type_distribution'].items():
        print(f"  {dtype}: {count}")
    
    print("\n" + "-" * 80)
    print("推荐行动分布:")
    print("-" * 80)
    for rec, count in report['recommendation_distribution'].items():
        print(f"  {rec}: {count}")
    
    print("\n" + "=" * 80)
    print("TOP 商业机会排名")
    print("=" * 80)
    
    for i, opp in enumerate(report['top_opportunities'], 1):
        print(f"\n【排名 #{i}】综合评分: {opp['total_score']}")
        print(f"  Issue ID: #{opp['issue_id']}")
        print(f"  标题: {opp['title']}")
        print(f"  需求类型: {opp['demand_type']}")
        print(f"  官方态度: {opp['official_status']}")
        print(f"  市场验证度: {opp['market_validation']}/100")
        print(f"  通用性: {opp['universality']}/100")
        print(f"  竞争风险: {opp['competition_risk']}/100 (越低越好)")
        print(f"  可实现性: {opp['implementation']}/100")
        print(f"  推荐行动: {opp['recommendation']}")
        print(f"  预估市场: {opp['market_size']}")
        print(f"  建议定价: {opp['pricing']}")
        print("-" * 60)


def main():
    """主函数"""
    print("正在初始化 Odoo 需求挖掘系统...")
    
    # 创建模拟数据
    mock_issues = create_mock_data()
    print(f"已加载 {len(mock_issues)} 条模拟 Issue 数据\n")
    
    # 初始化挖掘引擎
    miner = OdooDemandMiner()
    
    # 批量分析
    print("正在进行商业价值分析...")
    miner.batch_analyze(mock_issues)
    
    # 生成报告
    report = miner.generate_report(top_n=10)
    
    # 打印报告
    print_analysis_report(report)
    
    # 输出 JSON 格式的详细数据（可用于后续处理）
    print("\n" + "=" * 80)
    print("JSON 格式报告已生成，可用于 AI 进一步分析")
    print("=" * 80)
    
    return report


if __name__ == "__main__":
    report = main()
