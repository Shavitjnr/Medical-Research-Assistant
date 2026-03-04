import React from "react";
import { AgentGraph, AgentNode, AgentEdge } from "./AgentGraph";
import { 
  Cpu, Search, Brain, Code, ListChecks, RefreshCcw, ArrowRight, Database
} from "lucide-react";

// Professional blue-green color scheme
const COLORS = {
  primary:   "#0ea5e9",  // sky-500
  secondary: "#38bdf8",  // sky-400
  accent:    "#34d399",  // emerald-400
  dark:      "#0c4a6e",  // sky-950
  light:     "#7dd3fc",  // sky-300
  neutral:   "#10b981"   // emerald-500
};

// Define the agent nodes with positions for diagram layout
export const AGENT_NODES: AgentNode[] = [
  {
    id: "__start__",
    label: "Input",
    description: "User query",
    color: COLORS.accent,
    icon: <ArrowRight size={18} />,
    position: { x: 50, y: 100 },
  },
  {
    id: "evaluate",
    label: "Evaluation",
    description: "Evaluates the query complexity",
    color: COLORS.light,
    icon: <Cpu size={18} />,
    position: { x: 150, y: 100 },
  },
  {
    id: "orchestrate",
    label: "Orchestrator",
    description: "Plans and coordinates agents",
    color: COLORS.primary,
    icon: <ListChecks size={18} />,
    position: { x: 250, y: 100 },
  },
  {
    id: "group_info",
    label: "",
    description: "Collects information",
    color: "transparent",
    icon: <></>,
    position: { x: 350, y: 150 },
  },
  {
    id: "web_search",
    label: "Web Search",
    description: "Searches the internet",
    color: COLORS.secondary,
    icon: <Search size={18} />,
    position: { x: 350, y: 80 },
    group: "info",
  },
  {
    id: "medILlama",
    label: "Medical LLM",
    description: "Medical knowledge",
    color: COLORS.neutral,
    icon: <Brain size={18} />,
    position: { x: 350, y: 150 },
    group: "info",
  },
  {
    id: "rag",
    label: "RAG",
    description: "Retrieval Augmented Generation",
    color: COLORS.dark,
    icon: <Database size={18} />,
    position: { x: 350, y: 220 },
    group: "info",
  },
  {
    id: "compile",
    label: "Compiler",
    description: "Compiles the final answer",
    color: COLORS.primary,
    icon: <Code size={18} />,
    position: { x: 450, y: 150 },
  },
  {
    id: "reflect",
    label: "Reflection",
    description: "Quality check and feedback",
    color: COLORS.accent,
    icon: <RefreshCcw size={18} />,
    position: { x: 550, y: 150 },
  },
  {
    id: "__end__",
    label: "Final Output",
    description: "Response to user",
    color: COLORS.accent,
    icon: <ArrowRight size={18} />,
    position: { x: 650, y: 150 },
  },
];

// Define the edges between nodes - keeping current connections
export const AGENT_EDGES: AgentEdge[] = [
  { from: "__start__", to: "evaluate" },
  { from: "evaluate", to: "orchestrate" },
  { from: "orchestrate", to: "web_search" },
  { from: "orchestrate", to: "medILlama" },
  { from: "orchestrate", to: "rag" },
  { from: "web_search", to: "compile" },
  { from: "medILlama", to: "compile" },
  { from: "rag", to: "compile" },
  { from: "compile", to: "reflect" },
  { from: "reflect", to: "__end__" },
  { from: "reflect", to: "orchestrate", label: "Feedback" },
];

// Glassmorphism styles
const glassStyles = {
  background: 'rgba(255, 255, 255, 0.92)',
  backdropFilter: 'blur(12px)',
  border: '1px solid rgba(14, 165, 233, 0.2)',
  boxShadow: '0 4px 24px rgba(14, 165, 233, 0.1)'
};

interface AgentDiagramProps {
  activeAgents: Set<string>;
  completedAgents: Set<string>;
  onSelectAgent: (agentId: string) => void;
  selectedAgent: string | null;
}

const AgentDiagram: React.FC<AgentDiagramProps> = ({
  activeAgents,
  completedAgents,
  onSelectAgent,
  selectedAgent,
}) => {
  // Compute the active and completed nodes
  const computedActiveNodes = new Set(activeAgents);
  const computedCompletedNodes = new Set(completedAgents);
  
  // Add __start__ to completed nodes if any agent is active or completed
  if (activeAgents.size > 0 || completedAgents.size > 0) {
    computedCompletedNodes.add("__start__");
  }
  
  // Keep Final Output node highlighted (active) when workflow completes
  if (completedAgents.has("reflect")) {
    computedActiveNodes.add("__end__");
    // We also add it to completed nodes for the completed styling
    computedCompletedNodes.add("__end__");
  }
  
  // Error boundary to prevent crashes
  const handleDiagramError = (error: Error) => {
    console.error("AgentDiagram error:", error);
    return (
      <div 
        className="w-full h-full rounded-lg p-4 border border-red-500 text-red-400"
        style={glassStyles}
      >
        <h3>Diagram Error</h3>
        <p className="text-xs">Failed to render agent diagram</p>
      </div>
    );
  };

  try {
    return (
      <div 
        className="w-full h-full rounded-lg p-4"
        style={glassStyles}
      >
        <h3 className="text-sky-600 text-sm font-semibold mb-2 px-2">Agent Workflow</h3>
        <AgentGraph
          nodes={AGENT_NODES}
          edges={AGENT_EDGES}
          activeNodes={computedActiveNodes}
          completedNodes={computedCompletedNodes}
          onNodeClick={(id) => onSelectAgent && onSelectAgent(id)}
          selectedNode={selectedAgent}
        />
        <div className="mt-2 px-2">
          <p className="text-xs text-sky-400/70">
            Click on any agent to view its output
          </p>
        </div>
      </div>
    );
  } catch (error) {
    return handleDiagramError(error as Error);
  }
};

export default AgentDiagram; 