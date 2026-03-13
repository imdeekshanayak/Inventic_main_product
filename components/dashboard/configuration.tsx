"use client"

import { useState } from "react"
import { ChevronDown, Check, Save } from "lucide-react"

// Types
interface CheckItem {
  id: string
  name: string
  enabled: boolean
}

interface Agent {
  id: string
  name: string
  description: string
  enabled: boolean
  checks: CheckItem[]
}

interface ValidationRule {
  id: string
  name: string
  description: string
  value: string
  type: "text" | "number" | "percentage"
  enabled: boolean
}

interface ToggleSetting {
  id: string
  name: string
  description: string
  enabled: boolean
}

interface ConfigurationProps {
  title?: string
  subtitle?: string
  agents: Agent[]
  validationRules: ValidationRule[]
  toggleSettings: ToggleSetting[]
  onSave?: (data: { agents: Agent[]; validationRules: ValidationRule[]; toggleSettings: ToggleSetting[] }) => void
}

// Toggle Switch Component
function ToggleSwitch({ 
  checked, 
  onChange, 
  size = "default" 
}: { 
  checked: boolean
  onChange: () => void
  size?: "small" | "default"
}) {
  const sizeClasses = size === "small" 
    ? "w-9 h-5" 
    : "w-11 h-6"
  const dotSizeClasses = size === "small"
    ? "size-3.5"
    : "size-4"
  const dotPositionClasses = size === "small"
    ? (checked ? "left-5" : "left-1")
    : (checked ? "left-6" : "left-1")

  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative ${sizeClasses} rounded-full transition-colors ${
        checked ? "bg-primary" : "bg-muted"
      }`}
    >
      <span 
        className={`absolute top-1/2 -translate-y-1/2 ${dotSizeClasses} rounded-full bg-white shadow transition-all ${dotPositionClasses}`} 
      />
    </button>
  )
}

// Agent Card Component
function AgentCard({ 
  agent, 
  onToggle, 
  onCheckToggle,
  onSelectAll
}: { 
  agent: Agent
  onToggle: (id: string) => void
  onCheckToggle: (agentId: string, checkId: string) => void
  onSelectAll: (agentId: string, selectAll: boolean) => void
}) {
  const [expanded, setExpanded] = useState(false)
  const enabledChecksCount = agent.checks.filter(c => c.enabled).length
  const totalChecks = agent.checks.length
  const allSelected = enabledChecksCount === totalChecks

  return (
    <div 
      className={`border rounded-lg overflow-hidden transition-all ${
        agent.enabled 
          ? "border-primary/30 shadow-sm" 
          : "border-border"
      }`}
    >
      {/* Agent Header */}
      <div 
        className="flex items-center justify-between px-3.5 py-2.5 cursor-pointer hover:bg-secondary/30 transition-colors"
        onClick={() => agent.enabled && setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2.5">
          <ToggleSwitch 
            checked={agent.enabled} 
            onChange={() => {
              onToggle(agent.id)
              if (!agent.enabled) setExpanded(true)
              else setExpanded(false)
            }}
            size="small"
          />
          <div>
            <h4 className={`text-xs font-semibold ${agent.enabled ? "text-foreground" : "text-muted-foreground"}`}>
              {agent.name}
            </h4>
            <p className="text-[10px] text-muted-foreground">{agent.description}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {agent.enabled && (
            <>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-info-bg text-primary rounded">
                {enabledChecksCount}/{totalChecks}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setExpanded(!expanded)
                }}
                className="flex items-center justify-center size-5 rounded border border-border bg-card hover:bg-secondary transition-colors"
              >
                <ChevronDown className={`size-3 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`} />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Checks Panel */}
      {agent.enabled && expanded && (
        <div className="border-t border-primary/20 bg-card">
          <div className="px-3.5 py-2.5">
            {/* Header */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Checks</span>
              <button
                onClick={() => onSelectAll(agent.id, !allSelected)}
                className="px-2 py-0.5 text-[10px] font-semibold text-primary border border-primary/40 rounded hover:bg-info-bg transition-colors"
              >
                {allSelected ? "Deselect all" : "Select all"}
              </button>
            </div>

            {/* Check Items Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-1.5">
              {agent.checks.map((check) => (
                <button
                  key={check.id}
                  onClick={() => onCheckToggle(agent.id, check.id)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded border text-left transition-all ${
                    check.enabled 
                      ? "border-primary/30 bg-info-bg" 
                      : "border-border hover:border-primary/20 hover:bg-secondary/50"
                  }`}
                >
                  <div className={`flex items-center justify-center size-3.5 rounded border ${
                    check.enabled 
                      ? "bg-primary border-primary" 
                      : "border-muted-foreground/40"
                  }`}>
                    {check.enabled && <Check className="size-2.5 text-white" />}
                  </div>
                  <span className={`text-[10px] ${check.enabled ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
                    {check.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Configuration Input Component
function ConfigInput({ 
  label, 
  value, 
  onChange, 
  type = "text",
  placeholder = "Enter value"
}: {
  label: string
  value: string
  onChange: (value: string) => void
  type?: "text" | "number" | "percentage"
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-foreground">{label}</label>
      <input
        type={type === "percentage" ? "number" : type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 text-sm bg-secondary/50 border border-border rounded-lg outline-none transition-colors focus:border-primary focus:bg-card"
      />
    </div>
  )
}

// Main Configuration Component
export function Configuration({
  title = "Configuration",
  subtitle = "Manage analysis settings and thresholds",
  agents: initialAgents,
  validationRules: initialRules,
  toggleSettings: initialToggles,
  onSave
}: ConfigurationProps) {
  const [configTab, setConfigTab] = useState<"checks" | "validations" | "instructions">("checks")
  const [agents, setAgents] = useState(initialAgents)
  const [validationRules, setValidationRules] = useState(initialRules)
  const [toggleSettings, setToggleSettings] = useState(initialToggles)
  const [hasChanges, setHasChanges] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const activeAgentsCount = agents.filter(a => a.enabled).length
  const activeRulesCount = validationRules.filter(r => r.enabled).length

  const handleAgentToggle = (id: string) => {
    setAgents(agents.map(a => {
      if (a.id === id) {
        const newEnabled = !a.enabled
        return { 
          ...a, 
          enabled: newEnabled,
          checks: a.checks.map(c => ({ ...c, enabled: newEnabled }))
        }
      }
      return a
    }))
    setHasChanges(true)
  }

  const handleCheckToggle = (agentId: string, checkId: string) => {
    setAgents(agents.map(a => {
      if (a.id === agentId) {
        return {
          ...a,
          checks: a.checks.map(c => c.id === checkId ? { ...c, enabled: !c.enabled } : c)
        }
      }
      return a
    }))
    setHasChanges(true)
  }

  const handleSelectAll = (agentId: string, selectAll: boolean) => {
    setAgents(agents.map(a => {
      if (a.id === agentId) {
        return {
          ...a,
          checks: a.checks.map(c => ({ ...c, enabled: selectAll }))
        }
      }
      return a
    }))
    setHasChanges(true)
  }

  const handleRuleValueChange = (id: string, value: string) => {
    setValidationRules(validationRules.map(r => r.id === id ? { ...r, value } : r))
    setHasChanges(true)
  }

  const handleRuleToggle = (id: string) => {
    setValidationRules(validationRules.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r))
    setHasChanges(true)
  }

  const handleToggleSettingChange = (id: string) => {
    setToggleSettings(toggleSettings.map(t => t.id === id ? { ...t, enabled: !t.enabled } : t))
    setHasChanges(true)
  }

  const handleSave = async () => {
    setIsSaving(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    onSave?.({ agents, validationRules, toggleSettings })
    setHasChanges(false)
    setIsSaving(false)
  }

  const tabs = [
    { id: "checks" as const, label: "Checks & Agents" },
    { id: "validations" as const, label: "Validations & Thresholds" },
    { id: "instructions" as const, label: "Instructions" },
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
      </div>

      {/* Main Card */}
      <div className="bg-card border border-border rounded-xl shadow-sm overflow-hidden">
        {/* Tab Navigation */}
        <div className="flex items-center gap-1 p-2 bg-secondary/30 border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setConfigTab(tab.id)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                configTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-4">
          {/* Checks & Agents Tab */}
          {configTab === "checks" && (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/20">
                <div>
                  <h3 className="text-sm font-semibold text-foreground">Checks & Agents</h3>
                  <p className="text-xs text-muted-foreground">Enable agents and configure which checks each one should run</p>
                </div>
                <span className="px-2 py-1 text-[10px] font-semibold bg-info-bg text-primary rounded">
                  {activeAgentsCount} active
                </span>
              </div>
              <div className="p-3 flex flex-col gap-2">
                {agents.map((agent) => (
                  <AgentCard 
                    key={agent.id} 
                    agent={agent} 
                    onToggle={handleAgentToggle}
                    onCheckToggle={handleCheckToggle}
                    onSelectAll={handleSelectAll}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Validations & Thresholds Tab */}
          {configTab === "validations" && (
            <div className="flex flex-col gap-4">
              {/* Validation Settings */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/20">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">Validation Settings</h3>
                    <p className="text-xs text-muted-foreground">Configure threshold values for fraud detection</p>
                  </div>
                  <span className="px-2 py-1 text-[10px] font-semibold bg-info-bg text-primary rounded">
                    {activeRulesCount} active
                  </span>
                </div>
                <div className="p-3 grid grid-cols-2 lg:grid-cols-3 gap-3">
                  {validationRules.map((rule) => (
                    <div key={rule.id} className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-semibold text-foreground">{rule.name}</label>
                        <ToggleSwitch 
                          checked={rule.enabled} 
                          onChange={() => handleRuleToggle(rule.id)}
                          size="small"
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground">{rule.description}</p>
                      <input
                        type={rule.type === "text" ? "text" : "number"}
                        value={rule.value}
                        onChange={(e) => handleRuleValueChange(rule.id, e.target.value)}
                        disabled={!rule.enabled}
                        className={`w-full px-3 py-1.5 text-xs border border-border rounded outline-none transition-colors ${
                          rule.enabled 
                            ? "bg-secondary/50 focus:border-primary focus:bg-card" 
                            : "bg-muted/50 text-muted-foreground cursor-not-allowed"
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Toggle Settings */}
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <div className="px-4 py-3 border-b border-border bg-secondary/20">
                  <h3 className="text-sm font-semibold text-foreground">Behavior Settings</h3>
                  <p className="text-xs text-muted-foreground">Configure system behavior and fallback options</p>
                </div>
                <div className="p-3 flex flex-col gap-2">
                  {toggleSettings.map((setting) => (
                    <div 
                      key={setting.id}
                      className="flex items-center justify-between px-3 py-2 border border-border rounded-lg hover:bg-secondary/30 transition-colors"
                    >
                      <div>
                        <h4 className="text-xs font-semibold text-foreground">{setting.name}</h4>
                        <p className="text-[10px] text-muted-foreground">{setting.description}</p>
                      </div>
                      <ToggleSwitch 
                        checked={setting.enabled} 
                        onChange={() => handleToggleSettingChange(setting.id)}
                        size="small"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Instructions Tab */}
          {configTab === "instructions" && (
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="max-w-md mx-auto text-center">
                <div className="size-10 bg-secondary rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="size-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-1">Custom Instructions</h3>
                <p className="text-xs text-muted-foreground mb-4">
                  Set up custom instructions and guidelines for analysis workflows.
                </p>
                <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary border border-primary/40 rounded hover:bg-info-bg transition-colors">
                  <svg className="size-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Instruction
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Save Button Footer */}
        <div className="flex items-center justify-end px-4 py-3 border-t border-border bg-secondary/20">
          <button
            onClick={handleSave}
            disabled={!hasChanges || isSaving}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg font-medium text-xs transition-all ${
              hasChanges && !isSaving
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            }`}
          >
            <Save className="size-3.5" />
            {isSaving ? "Saving..." : "Save Configuration"}
          </button>
        </div>
      </div>
    </div>
  )
}

// Default configuration data generators
export function getDefaultAgents(type: "merchant" | "card" | "onboarding" | "prioritization"): Agent[] {
  const baseAgents: Agent[] = [
    {
      id: "profile-kyc",
      name: "Profile and KYC Analysis Agent",
      description: "Verifies identity, business age, and KYC compliance",
      enabled: true,
      checks: [
        { id: "identity-verification", name: "Identity Verification", enabled: true },
        { id: "business-registration", name: "Business Registration Check", enabled: true },
        { id: "kyc-document-validation", name: "KYC Document Validation", enabled: true },
      ]
    },
    {
      id: "website-analysis",
      name: "Website Analysis Agent",
      description: "Analyzes website content, policies, and risk categories",
      enabled: true,
      checks: [
        { id: "content-analysis", name: "Content Analysis", enabled: true },
        { id: "policy-check", name: "Policy Compliance Check", enabled: true },
        { id: "risk-category-detection", name: "Risk Category Detection", enabled: true },
        { id: "contact-info-validation", name: "Contact Info Validation", enabled: false },
      ]
    },
    {
      id: "security-analysis",
      name: "Security Analysis Agent",
      description: "Checks domain security, SSL, and WHOIS data",
      enabled: true,
      checks: [
        { id: "ssl-certificate", name: "SSL Certificate Check", enabled: true },
        { id: "whois-lookup", name: "WHOIS Data Lookup", enabled: true },
        { id: "domain-reputation", name: "Domain Reputation", enabled: true },
      ]
    },
    {
      id: "transaction-analysis",
      name: "Transaction Analysis Agent",
      description: "Monitors transaction patterns and anomalies",
      enabled: true,
      checks: [
        { id: "velocity-check", name: "Velocity Check", enabled: true },
        { id: "pattern-analysis", name: "Pattern Analysis", enabled: true },
        { id: "anomaly-detection", name: "Anomaly Detection", enabled: true },
        { id: "amount-threshold", name: "Amount Threshold Check", enabled: true },
        { id: "time-analysis", name: "Time-based Analysis", enabled: false },
        { id: "geographic-analysis", name: "Geographic Analysis", enabled: true },
        { id: "device-fingerprint", name: "Device Fingerprinting", enabled: false },
      ]
    },
    {
      id: "social-presence",
      name: "Social Media and Reviews Analysis Agent",
      description: "Reviews social media presence and public reputation",
      enabled: false,
      checks: [
        { id: "social-profile", name: "Social Profile Verification", enabled: false },
        { id: "review-analysis", name: "Review Analysis", enabled: false },
        { id: "sentiment-analysis", name: "Sentiment Analysis", enabled: false },
      ]
    },
  ]

  if (type === "merchant" || type === "prioritization") {
    baseAgents.push({
      id: "sku-analysis",
      name: "SKU Analysis Agent",
      description: "Validates product listings, prices, and SKU integrity",
      enabled: true,
      checks: [
        { id: "price-validation", name: "Price Validation", enabled: true },
        { id: "inventory-check", name: "Inventory Check", enabled: true },
        { id: "product-authenticity", name: "Product Authenticity", enabled: true },
        { id: "category-matching", name: "Category Matching", enabled: false },
        { id: "image-analysis", name: "Image Analysis", enabled: true },
        { id: "description-analysis", name: "Description Analysis", enabled: false },
      ]
    })
  }

  if (type === "card") {
    baseAgents.push({
      id: "card-verification",
      name: "Card Verification Agent",
      description: "Validates card details and detects stolen cards",
      enabled: true,
      checks: [
        { id: "bin-check", name: "BIN Check", enabled: true },
        { id: "card-testing", name: "Card Testing Detection", enabled: true },
        { id: "stolen-card-check", name: "Stolen Card Check", enabled: true },
        { id: "velocity-check", name: "Card Velocity Check", enabled: true },
      ]
    })
  }

  return baseAgents
}

export function getDefaultValidationRules(type: "merchant" | "card" | "onboarding" | "prioritization"): ValidationRule[] {
  return [
    { id: "fraud-ratio", name: "Fraud Ratio Threshold", description: "Maximum allowed fraud ratio", value: "0.5", type: "percentage", enabled: true },
    { id: "low-value-txn", name: "Low Value Transaction", description: "Minimum transaction value to flag", value: "10", type: "number", enabled: true },
    { id: "card-usage", name: "Card Usage Percentage", description: "Card usage threshold percentage", value: "80", type: "percentage", enabled: true },
    { id: "timing-anomaly", name: "Timing Anomaly Detection", description: "Timing anomaly threshold", value: "15", type: "percentage", enabled: true },
    { id: "drop-off-rate", name: "Drop-off Rate Ratio", description: "Maximum drop-off rate allowed", value: "0.3", type: "percentage", enabled: false },
    { id: "max-products", name: "Products to Scrape", description: "Maximum products to analyze", value: "50", type: "number", enabled: true },
  ]
}

export function getDefaultToggleSettings(type: "merchant" | "card" | "onboarding" | "prioritization"): ToggleSetting[] {
  return [
    { id: "continue-login", name: "Continue on Login Required", description: "Continue analysis when login is required on merchant site", enabled: true },
    { id: "cloudflare-block", name: "Continue on Cloudflare Block", description: "Continue analysis when Cloudflare blocks access", enabled: false },
    { id: "sku-failure", name: "Continue on SKU Scrape Failure", description: "Continue analysis when SKU scraping fails", enabled: false },
    { id: "app-blocked", name: "Proceed on App Blocked", description: "Continue when app analysis is blocked", enabled: true },
  ]
}
