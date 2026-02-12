import React, { useState } from 'react';
import { Bot, Play, Terminal, Cpu, FileText } from 'lucide-react';
import { ThemePalette, AgentConfig } from '../types';
import { runAgentTask } from '../services/geminiService';

interface Props {
  palette: ThemePalette;
  lang: 'en' | 'zh-TW';
}

const mockAgents: AgentConfig[] = [
  { name: 'Dr. Check', role: 'Compliance Validator', model: 'gemini-3-pro', description: 'Checks against FDA guidelines.' },
  { name: 'Summarizer', role: 'Technical Writer', model: 'gemini-2.5-flash', description: 'Condenses complex clinical data.' },
  { name: 'Translator', role: 'Localization Expert', model: 'claude-3.5', description: 'Translates EN <-> ZH with medical accuracy.' },
];

const AgentRunner: React.FC<Props> = ({ palette, lang }) => {
  const [selectedAgent, setSelectedAgent] = useState<AgentConfig>(mockAgents[0]);
  const [taskInput, setTaskInput] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    if (!taskInput) return;
    setIsRunning(true);
    const result = await runAgentTask(selectedAgent.role, taskInput, "Context from system files...");
    setOutput(result);
    setIsRunning(false);
  };

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Agent Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {mockAgents.map((agent) => (
          <div 
            key={agent.name}
            onClick={() => setSelectedAgent(agent)}
            className={`p-4 rounded-xl cursor-pointer border-2 transition-all ${selectedAgent.name === agent.name ? 'scale-105 shadow-md' : 'opacity-70 hover:opacity-100'}`}
            style={{ 
              backgroundColor: palette.surface, 
              borderColor: selectedAgent.name === agent.name ? palette.primary : 'transparent',
              color: palette.text
            }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                <Bot size={20} color={palette.primary} />
              </div>
              <span className="font-bold">{agent.name}</span>
            </div>
            <p className="text-xs opacity-80">{agent.role}</p>
          </div>
        ))}
      </div>

      {/* Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        
        {/* Input */}
        <div className="flex flex-col gap-2">
          <label className="font-bold flex items-center gap-2" style={{ color: palette.text }}>
            <Terminal size={16} /> Task Instruction
          </label>
          <textarea
            className="flex-1 p-4 rounded-xl resize-none shadow-inner border focus:outline-none focus:ring-2"
            style={{ 
              backgroundColor: palette.surface, 
              color: palette.text,
              borderColor: palette.primary + '40',
              ['--tw-ring-color' as any]: palette.primary 
            }}
            placeholder="Describe what the agent should do..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />
          <button
            onClick={handleRun}
            disabled={isRunning}
            className="py-3 px-6 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 hover:brightness-110"
            style={{ backgroundColor: palette.primary }}
          >
            {isRunning ? <Cpu className="animate-spin" /> : <Play fill="currentColor" />}
            Run Agent
          </button>
        </div>

        {/* Output */}
        <div className="flex flex-col gap-2">
          <label className="font-bold flex items-center gap-2" style={{ color: palette.text }}>
            <FileText size={16} /> Output
          </label>
          <div 
            className="flex-1 p-4 rounded-xl shadow-inner border overflow-y-auto font-mono text-sm leading-relaxed"
            style={{ 
              backgroundColor: palette.background, 
              color: palette.text,
              borderColor: palette.secondary + '30' 
            }}
          >
            {isRunning && <span className="animate-pulse">Agent is thinking...</span>}
            {!isRunning && !output && <span className="opacity-50">Results will appear here.</span>}
            {output}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentRunner;