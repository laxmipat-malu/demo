import React, { useState, useEffect } from 'react';

// --- Icon Imports ---
import {
  LayoutDashboard,
  Bot,
  DollarSign,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  PlayCircle,
  Zap,
  Bell,
  UserCheck,
  Briefcase,
  Settings,
  ShieldCheck,
  BarChart2,
  CreditCard,
  UserCog,
  FileText,
  ToggleLeft,
  ToggleRight,
  HardDrive,
  X, // For modal close
  Store, // For Agent Store
  Package, // For Tools/Agents
  Cpu, // For Models
  PenTool, // For Persona
  MousePointer, // For Trigger
  Brain, // For Memory
  Terminal, // For Log
  GitMerge, // For Workflow design
  Rocket, // For Deploy
  TestTube // For Simulate
} from 'lucide-react';

// --- Reusable Components ---

/**
 * StatCard: A reusable card for displaying key metrics.
 */
const StatCard = ({ title, value, icon, change, isCurrency = false }) => {
  const Icon = icon;
  const changeColor = change && change.startsWith('+') ? 'text-green-500' : 'text-red-500';
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg flex items-center space-x-4 transition-all hover:shadow-xl">
      <div className="flex-shrink-0 p-3 bg-indigo-100 text-indigo-600 rounded-full">
        <Icon size={24} />
      </div>
      <div>
        <div className="text-sm font-medium text-gray-500">{title}</div>
        <div className="text-2xl font-bold text-gray-900">
          {isCurrency ? `$${value}` : value}
        </div>
        {change && (
          <div className={`text-xs font-medium ${changeColor}`}>
            {change} vs last period
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * WorkflowRow: A component to display the status of a single workflow.
 */
const WorkflowRow = ({ workflow }) => {
  const getStatusIcon = () => {
    switch (workflow.status) {
      case 'Running':
        return <PlayCircle size={16} className="text-blue-500" />;
      case 'Completed':
        return <CheckCircle2 size={16} className="text-green-500" />;
      case 'Error':
        return <AlertCircle size={16} className="text-red-500" />;
      default:
        return <Clock size={16} className="text-gray-400" />;
    }
  };

  const effectivenessColor = workflow.effectiveness > 90 ? 'bg-green-500' : workflow.effectiveness > 70 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50">
      <td className="py-4 px-6 font-medium text-gray-900">{workflow.name}</td>
      <td className="py-4 px-6 text-gray-600">{workflow.department}</td>
      <td className="py-4 px-6">
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className="text-sm text-gray-700">{workflow.status}</span>
        </div>
      </td>
      <td className="py-4 px-6">
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full transition-all duration-500 ${effectivenessColor}`}
            style={{ width: `${workflow.effectiveness}%` }}
          ></div>
        </div>
      </td>
      <td className="py-4 px-6 text-right font-medium text-gray-900">{workflow.effectiveness.toFixed(0)}%</td>
      <td className="py-4 px-6 text-right space-x-2">
        <button className="p-2 text-blue-600 rounded-full hover:bg-blue-100" title="Simulate">
          <TestTube size={16} />
        </button>
        <button className="p-2 text-green-600 rounded-full hover:bg-green-100" title="Deploy">
          <Rocket size={16} />
        </button>
      </td>
    </tr>
  );
};

/**
 * ActionItem: A component for pending approvals and requests.
 */
const ActionItem = ({ item, onApprove, onDeny }) => {
  return (
    <li className="flex items-center justify-between py-3">
      <div>
        <p className="text-sm font-medium text-gray-900">{item.title}</p>
        <p className="text-xs text-gray-500">{item.description}</p>
      </div>
      <div className="flex-shrink-0 space-x-2">
        <button 
          onClick={() => onApprove(item.id)}
          className="px-3 py-1 text-xs font-medium text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors"
        >
          Approve
        </button>
        <button 
          onClick={() => onDeny(item.id)}
          className="px-3 py-1 text-xs font-medium text-white bg-red-600 rounded-full hover:bg-red-700 transition-colors"
        >
          Deny
        </button>
      </div>
    </li>
  );
};

/**
 * CreateWorkflowModal: An ADVANCED modal for creating workflows.
 */
const CreateWorkflowModal = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('');
  const [trigger, setTrigger] = useState('');
  const [assignedAgents, setAssignedAgents] = useState([]);

  const agentList = ["Finance-03", "HR-Onboard-01", "Support-04", "Legal-01"];

  const handleSave = () => {
    if (name && department && trigger && assignedAgents.length > 0) {
      onSave({ name, department });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Create New Workflow</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Left Column: Configuration */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Workflow Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., 'Sales: Lead Follow-up'"
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" 
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Department</label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a department...</option>
                <option value="Sales">Sales</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Human Resources">Human Resources</option>
                <option value="IT / Support">IT / Support</option>
                <option value="Operations">Operations</option>
                <option value="Legal">Legal</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Trigger</label>
              <select
                value={trigger}
                onChange={(e) => setTrigger(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="">Select a trigger...</option>
                <option value="api">API Call</option>
                <option value="email">New Email Received</option>
                <option value="schedule">Schedule (e.g., every 5 min)</option>
                <option value="manual">Manual</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Assign Agents (Mock Dynamic Team)</label>
              <div className="p-2 border border-gray-300 rounded-lg h-32 overflow-y-auto">
                {agentList.map(agent => (
                  <div key={agent} className="flex items-center">
                    <input type="checkbox" id={agent} value={agent} onChange={(e) => {
                      if (e.target.checked) {
                        setAssignedAgents([...assignedAgents, agent]);
                      } else {
                        setAssignedAgents(assignedAgents.filter(a => a !== agent));
                      }
                    }} className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                    <label htmlFor={agent} className="ml-2 text-sm text-gray-700">{agent}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Designer Placeholder */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 block mb-1">Visual Workflow Designer</label>
            <div className="flex-1 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-500">
              <GitMerge size={48} />
              <p className="mt-2 text-sm font-semibold">Visual Drag-and-Drop Studio</p>
              <p className="text-xs text-center px-4">"In a real product, you'd design the workflow logic here, connecting agents, tools, and rules."</p>
            </div>
          </div>
        </div>

        <div className="flex justify-end items-center p-6 bg-gray-50 border-t border-gray-200 rounded-b-xl space-x-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-white text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          <button 
            onClick={handleSave}
            disabled={!name || !department || !trigger || assignedAgents.length === 0}
            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300"
          >
            Save Workflow
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * CreateAgentModal: A new modal for creating agents.
 */
const CreateAgentModal = ({ onClose, onSave }) => {
  const [name, setName] = useState('');
  const [persona, setPersona] = useState('You are a helpful assistant.');
  const [model, setModel] = useState('gemini-2.5-flash-preview-09-2025');
  const [tools, setTools] = useState([]);

  const allTools = ["Salesforce API", "Google Calendar", "Send Email", "Read PDF", "Calculator"];

  const handleSave = () => {
    if (name && persona && model) {
      onSave({ name, persona, model, tools });
    }
  };
  
  const handleToolToggle = (tool) => {
    setTools(prev => prev.includes(tool) ? prev.filter(t => t !== tool) : [...prev, tool]);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Create New Agent</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>
        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Agent Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., 'Finance-Auditor-01'"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" 
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Persona (System Prompt)</label>
            <textarea
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              rows="4"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Model (Mock "BYOM")</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="gemini-2.5-flash-preview-09-2025">Gemini 2.5 Flash</option>
              <option value="gpt-4o">OpenAI GPT-4o</option>
              <option value="claude-3.5-sonnet">Anthropic Claude 3.5 Sonnet</option>
              <option value="llama-3-70b">Meta Llama 3 70B (Self-Hosted)</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Assign Tools</label>
            <div className="p-3 border border-gray-300 rounded-lg h-36 overflow-y-auto space-y-2">
              {allTools.map(tool => (
                <div key={tool} className="flex items-center">
                  <input type="checkbox" id={`tool-${tool}`} checked={tools.includes(tool)} onChange={() => handleToolToggle(tool)} className="h-4 w-4 text-indigo-600 border-gray-300 rounded" />
                  <label htmlFor={`tool-${tool}`} className="ml-2 text-sm text-gray-700">{tool}</label>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-end items-center p-6 bg-gray-50 border-t border-gray-200 rounded-b-xl space-x-3">
          <button onClick={onClose} className="px-4 py-2 bg-white text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50">Cancel</button>
          <button onClick={handleSave} disabled={!name || !persona} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300">Save Agent</button>
        </div>
      </div>
    </div>
  );
};


// --- Page Components ---

/**
 * DashboardPage: The main dashboard view.
 */
const DashboardPage = ({ 
  activeAgents, 
  estimatedCost, 
  pendingApprovals, 
  accessRequests,
  handleApproveApproval,
  handleDenyApproval,
  handleApproveAccess,
  handleDenyAccess
}) => {
  const [activityFeed, setActivityFeed] = useState([
    { id: 1, text: "Agent 'Finance-03' processed invoice #8372A.", time: "1 min ago" },
    { id: 2, text: "Agent 'HR-Onboard-01' sent welcome email to 'new.hire@customer.com'.", time: "3 mins ago" },
    { id: 3, text: "Agent 'Marketing-Gen-05' generated 10 ad variations for 'Summer Sale'.", time: "5 mins ago" },
  ]);
  const [workflows, setWorkflows] = useState([
    { id: 1, name: "HR: New Hire Onboarding", department: "Human Resources", status: "Running", effectiveness: 92.4 },
    { id: 2, name: "Finance: Invoice Processing", department: "Finance", status: "Running", effectiveness: 88.1 },
    { id: 3, name: "Marketing: Ad Copy Generation", department: "Marketing", status: "Completed", effectiveness: 95.7 },
    { id: 4, name: "IT: User Support Tickets", department: "IT / Support", status: "Running", effectiveness: 76.2 },
    { id: 5, name: "Ops: Supply Chain Re-order", department: "Operations", status: "Error", effectiveness: 45.0 },
  ]);

  // Simulation engine for page-specific items
  useEffect(() => {
    // Simulate new activity feed items
    const activityInterval = setInterval(() => {
      const mockAgents = ["Finance-02", "HR-01", "Support-04", "Ops-07", "Marketing-Gen-02"];
      const mockTasks = [
        "analyzed vendor contract #92B", 
        "resolved support ticket #8874", 
        "onboarded user 'a.newman@corp.com'", 
        "flagged anomaly in Q4 budget",
        "generated social media post drafts"
      ];
      const newActivity = {
        id: Date.now(),
        text: `Agent '${mockAgents[Math.floor(Math.random() * mockAgents.length)]}' ${mockTasks[Math.floor(Math.random() * mockTasks.length)]}.`,
        time: "Just now"
      };
      setActivityFeed(prev => [newActivity, ...prev.slice(0, 5)]);
    }, 3000);

    // Simulate workflow effectiveness changes
    const workflowInterval = setInterval(() => {
      setWorkflows(prevWorkflows =>
        prevWorkflows.map(wf => {
          let newEffectiveness = wf.effectiveness;
          if (wf.status === 'Running') {
            newEffectiveness = Math.min(100, wf.effectiveness + (Math.random() * 0.5));
          } else if (wf.status === 'Error') {
             newEffectiveness = Math.max(0, wf.effectiveness - (Math.random() * 0.2));
          }
          return { ...wf, effectiveness: newEffectiveness };
        })
      );
    }, 2000);

    return () => {
      clearInterval(activityInterval);
      clearInterval(workflowInterval);
    };
  }, []);
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {/* --- Stat Cards --- */}
      <StatCard
        title="Active Agents"
        value={activeAgents}
        icon={Bot}
        change="+2.5%"
      />
      <StatCard
        title="Estimated Cost (Today)"
        value={estimatedCost.toFixed(2)}
        icon={DollarSign}
        isCurrency={true}
      />
      <StatCard
        title="Workflows Running"
        value={workflows.filter(w => w.status === 'Running').length}
        icon={Briefcase}
        change="-1.2%"
      />
      <StatCard
        title="Pending Actions"
        value={pendingApprovals.length + accessRequests.length}
        icon={AlertCircle}
        change="+3 new"
      />

      {/* --- Workflow Status (Horizontal) --- */}
      <div className="col-span-1 md:col-span-2 xl:col-span-4 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Workflow Processing & Effectiveness</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                <th className="py-3 px-6">Process Name</th>
                <th className="py-3 px-6">Department</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6">Effectiveness</th>
                <th className="py-3 px-6 text-right">%</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {workflows.map(wf => (
                <WorkflowRow key={wf.id} workflow={wf} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* --- Real-Time Activity Feed --- */}
      <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Real-Time Activity Feed</h3>
        <ul className="space-y-4">
          {activityFeed.map(item => (
            <li key={item.id} className="flex space-x-3">
              <div className="flex-shrink-0 p-2 bg-indigo-100 text-indigo-600 rounded-full">
                <Zap size={16} />
              </div>
              <div>
                <p className="text-sm text-gray-700">{item.text}</p>
                <p className="text-xs text-gray-400">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* --- Pending Actions & Access --- */}
      <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Approvals Pending */}
          <div>
            <h4 className="flex items-center text-sm font-semibold text-gray-700 mb-3">
              <ShieldCheck size={16} className="mr-2 text-yellow-500" />
              Approvals Pending ({pendingApprovals.length})
            </h4>
            <ul className="divide-y divide-gray-200">
              {pendingApprovals.length > 0 ? (
                pendingApprovals.map(item => (
                  <ActionItem 
                    key={item.id} 
                    item={item} 
                    onApprove={() => handleApproveApproval(item.id)}
                    onDeny={() => handleDenyApproval(item.id)}
                  />
                ))
              ) : (
                <p className="text-sm text-gray-500 italic py-3">No pending approvals.</p>
              )}
            </ul>
          </div>
          {/* Access Requests */}
          <div>
            <h4 className="flex items-center text-sm font-semibold text-gray-700 mb-3">
              <UserCheck size={16} className="mr-2 text-blue-500" />
              Access Requests ({accessRequests.length})
            </h4>
            <ul className="divide-y divide-gray-200">
              {accessRequests.length > 0 ? (
                accessRequests.map(item => (
                  <ActionItem 
                    key={item.id} 
                    item={item} 
                    onApprove={() => handleApproveAccess(item.id)}
                    onDeny={() => handleDenyAccess(item.id)}
                  />
                ))
              ) : (
                <p className="text-sm text-gray-500 italic py-3">No new access requests.</p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * WorkflowsPage: Placeholder for workflow management.
 */
const WorkflowsPage = () => {
  const [workflows, setWorkflows] = useState([
    { id: 1, name: "HR: New Hire Onboarding", department: "Human Resources", status: "Running", effectiveness: 92.4 },
    { id: 2, name: "Finance: Invoice Processing", department: "Finance", status: "Running", effectiveness: 88.1 },
    { id: 3, name: "Marketing: Ad Copy Generation", department: "Marketing", status: "Completed", effectiveness: 95.7 },
    { id: 4, name: "IT: User Support Tickets", department: "IT / Support", status: "Running", effectiveness: 76.2 },
    { id: 5, name: "Ops: Supply Chain Re-order", department: "Operations", status: "Error", effectiveness: 45.0 },
    { id: 6, name: "Legal: Contract Review", department: "Legal", status: "Paused", effectiveness: 90.0 },
    { id: 7, name: "Sales: Lead Qualification", department: "Sales", status: "Running", effectiveness: 81.3 },
  ]);
  const [showModal, setShowModal] = useState(false);

  const handleSaveWorkflow = (newWorkflow) => {
    const workflowToAdd = {
      id: Date.now(), // simple unique id
      status: 'Paused', // new workflows start as Paused
      effectiveness: 0, // new workflows start at 0%
      ...newWorkflow, // this will include name and department
    };
    setWorkflows(prev => [workflowToAdd, ...prev]);
    setShowModal(false);
  };
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Manage All Workflows</h3>
        <button 
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center space-x-2"
        >
          <Zap size={16} />
          <span>Create New Workflow</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-200 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              <th className="py-3 px-6">Process Name</th>
              <th className="py-3 px-6">Department</th>
              <th className="py-3 px-6">Status</th>
              <th className="py-3 px-6">Effectiveness</th>
              <th className="py-3 px-6 text-right">%</th>
              <th className="py-3 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {workflows.map(wf => (
              <WorkflowRow key={wf.id} workflow={wf} />
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <CreateWorkflowModal 
          onClose={() => setShowModal(false)} 
          onSave={handleSaveWorkflow} 
        />
      )}
    </div>
  );
};

/**
 * AgentsPage: Placeholder for agent management.
 */
const AgentsPage = () => {
  const [agents, setAgents] = useState([
    { id: 1, name: "Finance-03", workflow: "Invoice Processing", status: "Active", tasks: 132 },
    { id: 2, name: "HR-Onboard-01", workflow: "New Hire Onboarding", status: "Active", tasks: 8 },
    { id: 3, name: "Marketing-Gen-05", workflow: "Ad Copy Generation", status: "Idle", tasks: 45 },
    { id: 4, name: "Support-04", workflow: "User Support Tickets", status: "Active", tasks: 89 },
    { id: 5, name: "Ops-07", workflow: "Supply Chain Re-order", status: "Error", tasks: 3 },
    { id: 6, name: "Legal-01", workflow: "Contract Review", status: "Paused", tasks: 14 },
  ]);
  const [showModal, setShowModal] = useState(false);

  const handleSaveAgent = (newAgent) => {
    const agentToAdd = {
      id: Date.now(),
      workflow: "Unassigned",
      status: "Idle",
      tasks: 0,
      ...newAgent
    };
    setAgents(prev => [agentToAdd, ...prev]);
    setShowModal(false);
  };
  
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-semibold text-gray-900">Digital Workforce</h3>
        <button 
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center space-x-2"
        >
          <Bot size={16} />
          <span>Create New Agent</span>
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map(agent => (
          <div key={agent.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full"><Bot size={24} /></div>
                <h4 className="text-lg font-semibold text-gray-900">{agent.name}</h4>
              </div>
              <p className="text-sm text-gray-500 mb-1">Workflow: <span className="font-medium text-gray-700">{agent.workflow}</span></p>
              <p className="text-sm text-gray-500 mb-1">Status: 
                <span className={`font-medium ${
                  agent.status === 'Active' ? 'text-green-600' :
                  agent.status === 'Error' ? 'text-red-600' :
                  'text-yellow-600'
                }`}> {agent.status}</span>
              </p>
              <p className="text-sm text-gray-500">Tasks Today: <span className="font-medium text-gray-700">{agent.tasks}</span></p>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex space-x-2">
              <button className="flex-1 text-xs text-indigo-600 font-medium py-2 rounded-lg border border-indigo-200 hover:bg-indigo-50 flex items-center justify-center space-x-1">
                <Terminal size={14} />
                <span>View Live Log</span>
              </button>
              <button className="flex-1 text-xs text-gray-600 font-medium py-2 rounded-lg border border-gray-200 hover:bg-gray-50 flex items-center justify-center space-x-1">
                <Brain size={14} />
                <span>Manage Memory</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <CreateAgentModal 
          onClose={() => setShowModal(false)}
          onSave={handleSaveAgent}
        />
      )}
    </>
  );
};

/**
 * AnalyticsPage: Placeholder for analytics.
 */
const AnalyticsPage = ({ activeAgents, estimatedCost }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cost vs. Value (ROI) - Mock</h3>
          <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
            [Bar chart showing 'Platform Cost' vs 'Human Cost Avoided']
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Human Hours Saved (by Dept) - Mock</h3>
          <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
            [Line chart tracking hours saved over time]
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Automation Rate (Full vs. Human-in-the-Loop) - Mock</h3>
          <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
            [Pie chart showing 85% Full Automation, 15% HITL]
          </div>
        </div>
      </div>
      
      {/* Right Column */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Proactive Optimizations</h3>
          <p className="text-sm text-gray-600 mb-4">Your AI platform is monitoring for inefficiencies. (Mock "Self-Optimizing" feature)</p>
          <ul className="space-y-3">
            <li className="p-3 bg-indigo-50 rounded-lg">
              <p className="text-sm font-medium text-indigo-800">Workflow 'Invoice Processing' can be 15% faster by parallelizing tasks.</p>
              <button className="text-xs font-semibold text-indigo-600 hover:underline mt-1">Deploy Optimization?</button>
            </li>
            <li className="p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm font-medium text-yellow-800">80% of 'IT Support' approvals are for password resets. </p>
              <button className="text-xs font-semibold text-yellow-600 hover:underline mt-1">Automate this rule?</button>
            </li>
          </ul>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Cost</h3>
          <p className="text-4xl font-bold text-gray-900">${estimatedCost.toFixed(2)}</p>
          <p className="text-sm text-gray-500 mt-2">Active Agents: <span className="font-bold text-gray-700">{activeAgents}</span></p>
        </div>
      </div>
    </div>
  );
};

/**
 * BillingPage: Placeholder for billing.
 */
const BillingPage = ({ estimatedCost }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing Overview</h3>
        <p className="text-gray-600 mb-2">Current Plan: <span className="font-bold text-indigo-600">Enterprise (Annual)</span></p>
        <p className="text-gray-600 mb-4">Next billing date: <span className="font-medium text-gray-800">November 1, 2025</span></p>
        
        <h4 className="font-semibold text-gray-800 mb-2">Usage This Cycle</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Agent Actions:</span>
            <span className="font-medium text-gray-900">1,402,300 / 2,000,000</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-indigo-600 h-2.5 rounded-full" style={{width: "70%"}}></div>
          </div>
          <div className="flex justify-between mt-2">
            <span>Active Workflows:</span>
            <span className="font-medium text-gray-900">7 / 10</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-blue-500 h-2.5 rounded-full" style={{width: "70%"}}></div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="font-semibold text-gray-800 mb-2">Payment Method</h4>
          <div className="flex items-center space-x-3">
            <CreditCard size={20} className="text-gray-500" />
            <span className="text-gray-700">Visa ending in **** 4242</span>
            <button className="text-sm text-indigo-600 hover:underline">Update</button>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Costs</h3>
        <p className="text-sm text-gray-500">Estimated cost for today:</p>
        <p className="text-4xl font-bold text-gray-900">${estimatedCost.toFixed(2)}</p>
        <p className="text-sm text-gray-500 mt-4">Estimated cost for this billing cycle:</p>
        <p className="text-4xl font-bold text-gray-900">$1,845.12</p>
        <button className="mt-6 w-full bg-indigo-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-indigo-700">
          Download Invoice
        </button>
      </div>
    </div>
  );
};

/**
 * AdminPage: Placeholder for admin & security.
 */
const AdminPage = ({
  pendingApprovals, 
  accessRequests,
  handleApproveApproval,
  handleDenyApproval,
  handleApproveAccess,
  handleDenyAccess
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Manage Access Requests</h3>
        <ul className="divide-y divide-gray-200">
          {accessRequests.length > 0 ? (
            accessRequests.map(item => (
              <ActionItem 
                key={item.id} 
                item={item} 
                onApprove={() => handleApproveAccess(item.id)}
                onDeny={() => handleDenyAccess(item.id)}
              />
            ))
          ) : (
            <p className="text-sm text-gray-500 italic py-3">No new access requests.</p>
          )}
        </ul>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Manage Pending Approvals</h3>
        <ul className="divide-y divide-gray-200">
          {pendingApprovals.length > 0 ? (
            pendingApprovals.map(item => (
              <ActionItem 
                key={item.id} 
                item={item} 
                onApprove={() => handleApproveApproval(item.id)}
                onDeny={() => handleDenyApproval(item.id)}
              />
            ))
          ) : (
            <p className="text-sm text-gray-500 italic py-3">No pending approvals.</p>
          )}
        </ul>
      </div>
      <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">User Management</h3>
        <div className="flex items-center space-x-2 mb-4">
          <input type="text" placeholder="Search users..." className="flex-grow px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
            Add User
          </button>
        </div>
        {/* Placeholder for user list */}
        <p className="text-sm text-gray-500 italic">User list would appear here.</p>
      </div>
    </div>
  );
};

/**
 * SettingsPage: Placeholder for settings.
 */
const SettingsPage = () => {
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState('light');
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile</h3>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input type="text" value="Demo User" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" value="investor@demo.com" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
            Save Changes
          </button>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferences</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Enable Email Notifications</span>
            <button onClick={() => setNotifications(!notifications)}>
              {notifications ? <ToggleRight size={32} className="text-indigo-600" /> : <ToggleLeft size={32} className="text-gray-400" />}
            </button>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Theme</label>
            <select value={theme} onChange={(e) => setTheme(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500">
              <option value="light">Light</option>
              <option value="dark">Dark (Coming Soon)</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * AgentStorePage: A new page to mock the internal marketplace.
 */
const AgentStorePage = () => {
  const [installed, setInstalled] = useState(['Salesforce Connector']);
  
  const storeItems = [
    { type: 'Agent', name: 'Finance: Vendor Risk-Checker', description: 'Cross-references new vendors against compliance databases.', icon: ShieldCheck, category: 'Finance' },
    { type: 'Agent', name: 'Legal: NDA Analyzer', description: 'Reads NDA contracts and flags non-standard clauses.', icon: FileText, category: 'Legal' },
    { type: 'Tool', name: 'Salesforce Connector', description: 'Allows agents to read and write to Salesforce objects.', icon: Package, category: 'Connectors' },
    { type: 'Tool', name: 'Google Calendar API', description: 'Gives agents the ability to read and create calendar events.', icon: Package, category: 'Connectors' },
    { type: 'Agent', name: 'HR: Interview Scheduler', description: 'Coordinates between calendars to schedule interviews.', icon: Users, category: 'HR' },
    { type: 'Agent', name: 'Marketing: Sentiment Analyzer', description: 'Reads social media mentions and reports on sentiment.', icon: BarChart2, category: 'Marketing' },
  ];

  const handleInstall = (name) => {
    if (!installed.includes(name)) {
      setInstalled([...installed, name]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">Internal Agent & Tool Store</h3>
        <p className="text-sm text-gray-600">Empower your workflows by installing pre-built agents and tools developed by your team.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {storeItems.map(item => (
          <div key={item.name} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full">
                  <item.icon size={20} />
                </div>
                <div>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.type === 'Agent' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>{item.type}</span>
                </div>
              </div>
              <h4 className="text-md font-semibold text-gray-900">{item.name}</h4>
              <p className="text-sm text-gray-500 mt-1">{item.description}</p>
            </div>
            <button 
              onClick={() => handleInstall(item.name)}
              disabled={installed.includes(item.name)}
              className="mt-4 w-full text-sm font-medium py-2 rounded-lg transition-colors disabled:bg-gray-200 disabled:text-gray-500 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
            >
              {installed.includes(item.name) ? 'Installed' : 'Install'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};


// --- Main App Component ---

export default function App() {
  // --- State Management ---
  const [activeView, setActiveView] = useState('Dashboard');
  const [loggedInUsers, setLoggedInUsers] = useState(142);
  const [activeAgents, setActiveAgents] = useState(88);
  const [estimatedCost, setEstimatedCost] = useState(4205.67);
  const [pendingApprovals, setPendingApprovals] = useState([
    { id: 1, title: "Approve $500+ Expense", description: "Agent 'Finance-02' flagged expense by 'J. Doe'." },
    { id: 2, title: "Run Q4 Marketing Campaign", description: "Agent 'Marketing-Orchestrator' awaits go-ahead." },
  ]);
  const [accessRequests, setAccessRequests] = useState([
    { id: 1, title: "Access: 'Sales-CRM'", description: "User 's.smith@customer.com' requests read access." },
  ]);

  // --- Simulation Engine (Global) ---
  useEffect(() => {
    // Simulate active agents and users fluctuating
    const userAgentInterval = setInterval(() => {
      setActiveAgents(prev => Math.max(80, prev + (Math.random() > 0.5 ? 1 : -1)));
      setLoggedInUsers(prev => Math.max(130, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 2500);

    // Simulate costs increasing
    const costInterval = setInterval(() => {
      setEstimatedCost(prev => prev + (Math.random() * 0.15));
    }, 1500);
    
    // Simulate new pending actions (occasionally)
    const actionInterval = setInterval(() => {
      if (Math.random() > 0.8) {
        setPendingApprovals(prev => [
          ...prev,
          { id: Date.now(), title: "Approve Data-Access", description: "Agent 'Security-01' flagged new API key." }
        ]);
      }
      if (Math.random() > 0.9) {
        setAccessRequests(prev => [
          ...prev,
          { id: Date.now(), title: "Access: 'Finance-Dashboard'", description: "User 'm.chen@investor.com' requests view." }
        ]);
      }
    }, 8000);

    // Cleanup intervals on component unmount
    return () => {
      clearInterval(userAgentInterval);
      clearInterval(costInterval);
      clearInterval(actionInterval);
    };
  }, []);

  // --- Action Handlers ---
  const handleApproveApproval = (id) => {
    setPendingApprovals(prev => prev.filter(item => item.id !== id));
  };
  const handleDenyApproval = (id) => {
    setPendingApprovals(prev => prev.filter(item => item.id !== id));
  };
  const handleApproveAccess = (id) => {
    setAccessRequests(prev => prev.filter(item => item.id !== id));
  };
  const handleDenyAccess = (id) => {
    setAccessRequests(prev => prev.filter(item => item.id !== id));
  };

  // --- Sidebar Items ---
  const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard" },
    { icon: Briefcase, label: "Workflows" },
    { icon: Bot, label: "Agents" },
    { icon: Store, label: "Agent Store" },
    { icon: BarChart2, label: "Analytics" },
    { icon: DollarSign, label: "Billing" },
    { icon: ShieldCheck, label: "Admin & Security" },
    { icon: Settings, label: "Settings" },
  ];

  // --- View Renderer ---
  const renderActiveView = () => {
    switch (activeView) {
      case 'Dashboard':
        return <DashboardPage 
                  activeAgents={activeAgents}
                  estimatedCost={estimatedCost}
                  pendingApprovals={pendingApprovals}
                  accessRequests={accessRequests}
                  handleApproveApproval={handleApproveApproval}
                  handleDenyApproval={handleDenyApproval}
                  handleApproveAccess={handleApproveAccess}
                  handleDenyAccess={handleDenyAccess}
                />;
      case 'Workflows':
        return <WorkflowsPage />;
      case 'Agents':
        return <AgentsPage />;
      case 'Agent Store':
        return <AgentStorePage />;
      case 'Analytics':
        return <AnalyticsPage activeAgents={activeAgents} estimatedCost={estimatedCost} />;
      case 'Billing':
        return <BillingPage estimatedCost={estimatedCost} />;
      case 'Admin & Security':
        return <AdminPage 
                  pendingApprovals={pendingApprovals}
                  accessRequests={accessRequests}
                  handleApproveApproval={handleApproveApproval}
                  handleDenyApproval={handleDenyApproval}
                  handleApproveAccess={handleApproveAccess}
                  handleDenyAccess={handleDenyAccess}
                />;
      case 'Settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  // --- Render (JSX) ---
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* --- Sidebar --- */}
      <nav className="w-64 bg-gray-900 text-gray-300 flex-shrink-0 flex flex-col">
        <div className="h-20 flex items-center justify-center text-2xl font-bold text-white">
          <Zap size={28} className="text-indigo-400 mr-3" />
          AgenticFlow
        </div>
        <ul className="flex-1 px-4 py-6 space-y-2">
          {sidebarItems.map((item) => (
            <li key={item.label}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveView(item.label);
                }}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeView === item.label
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-gray-800 hover:text-white"
                }`}
              >
                <item.icon size={20} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="p-4 border-t border-gray-700">
          <div className="p-4 bg-gray-800 rounded-lg text-center">
            <h4 className="font-semibold text-white">Upgrade Your Plan</h4>
            <p className="text-xs text-gray-400 mt-1 mb-3">Get access to more agents and advanced features.</p>
            <button className="w-full bg-indigo-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-indigo-700 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </nav>

      {/* --- Main Content Area --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* --- Header --- */}
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="text-2xl font-semibold text-gray-900">{activeView}</h1>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm">
              <Users size={18} className="text-gray-500" />
              <span className="font-medium text-gray-700">{loggedInUsers}</span>
              <span className="text-gray-500">Users Logged In</span>
            </div>
            <Bell size={20} className="text-gray-500 hover:text-gray-900 cursor-pointer" />
            <div className="flex items-center space-x-3">
              <img
                src="https://placehold.co/40x40/6366F1/FFFFFF?text=A"
                alt="Admin User"
                className="w-10 h-10 rounded-full border-2 border-indigo-200"
              />
              <div>
                <div className="text-sm font-medium text-gray-900">Demo User</div>
                <div className="text-xs text-gray-500">Investor / Admin</div>
              </div>
            </div>
          </div>
        </header>

        {/* --- Main Dashboard Grid --- */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}

