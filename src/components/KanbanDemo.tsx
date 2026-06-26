import React, { useState } from 'react';
import { Plus, Trash2, ArrowRight, ArrowLeft, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Task {
  id: string;
  title: string;
  desc: string;
  priority: 'low' | 'medium' | 'high';
  column: 'todo' | 'in_progress' | 'review' | 'done';
}

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Research user feedback',
    desc: 'Analyze survey responses from early beta testers.',
    priority: 'medium',
    column: 'todo',
  },
  {
    id: '2',
    title: 'Design premium glass UI theme',
    desc: 'Create CSS variable systems for dark/light mode.',
    priority: 'high',
    column: 'in_progress',
  },
  {
    id: '3',
    title: 'Implement Kanban board demo',
    desc: 'Create drag-and-drop interface for SaaS landing page.',
    priority: 'high',
    column: 'review',
  },
  {
    id: '4',
    title: 'Set up Google Analytics tag',
    desc: 'Track conversions and custom checkout page clicks.',
    priority: 'low',
    column: 'done',
  },
];

export default function KanbanDemo() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [showAddForm, setShowAddForm] = useState(false);

  // Drag and Drop state
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedTaskId(id);
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (column: Task['column']) => {
    if (!draggedTaskId) return;
    moveTaskToColumn(draggedTaskId, column);
    setDraggedTaskId(null);
  };

  const moveTaskToColumn = (taskId: string, targetColumn: Task['column']) => {
    const originalTask = tasks.find(t => t.id === taskId);
    if (!originalTask) return;
    
    // Check if task is being moved to Done from a different column
    if (targetColumn === 'done' && originalTask.column !== 'done') {
      triggerConfetti();
    }

    setTasks(prev => 
      prev.map(t => t.id === taskId ? { ...t, column: targetColumn } : t)
    );
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#a855f7', '#ec4899', '#10b981'],
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      desc: newDesc.trim() || 'No description provided.',
      priority: newPriority,
      column: 'todo',
    };

    setTasks(prev => [...prev, newTask]);
    setNewTitle('');
    setNewDesc('');
    setNewPriority('medium');
    setShowAddForm(false);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const getPriorityIcon = (priority: Task['priority']) => {
    switch (priority) {
      case 'high': return <AlertTriangle size={12} className="priority-high-icon" />;
      case 'medium': return <Clock size={12} className="priority-medium-icon" />;
      case 'low': return <CheckCircle2 size={12} className="priority-low-icon" />;
    }
  };

  const renderColumn = (colId: Task['column'], colName: string, glowClass: string) => {
    const colTasks = tasks.filter(t => t.column === colId);
    
    return (
      <div 
        className="kanban-column"
        onDragOver={handleDragOver}
        onDrop={() => handleDrop(colId)}
      >
        <div className="column-header">
          <div className="column-title-wrapper">
            <span className={`column-indicator ${glowClass}`}></span>
            <h3>{colName}</h3>
          </div>
          <span className="task-count">{colTasks.length}</span>
        </div>

        <div className="column-tasks">
          {colTasks.length === 0 ? (
            <div className="empty-column-placeholder">
              Drag tasks here
            </div>
          ) : (
            colTasks.map(task => (
              <div 
                key={task.id}
                className={`kanban-task-card ${draggedTaskId === task.id ? 'dragging' : ''}`}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
              >
                <div className="task-card-header">
                  <span className={`task-priority-badge priority-${task.priority}`}>
                    {getPriorityIcon(task.priority)} {task.priority}
                  </span>
                  <button 
                    onClick={() => handleDeleteTask(task.id)} 
                    className="delete-task-btn"
                    title="Delete task"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <h4 className="task-card-title">{task.title}</h4>
                <p className="task-card-desc">{task.desc}</p>

                {/* Mobile/Accessible buttons to move task */}
                <div className="task-move-actions">
                  {colId !== 'todo' && (
                    <button 
                      onClick={() => moveTaskToColumn(task.id, colId === 'in_progress' ? 'todo' : colId === 'review' ? 'in_progress' : 'review')}
                      title="Move Left"
                    >
                      <ArrowLeft size={12} />
                    </button>
                  )}
                  <span className="drag-hint">Drag & drop</span>
                  {colId !== 'done' && (
                    <button 
                      onClick={() => moveTaskToColumn(task.id, colId === 'todo' ? 'in_progress' : colId === 'in_progress' ? 'review' : 'done')}
                      title="Move Right"
                    >
                      <ArrowRight size={12} />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="demo" className="demo-section">
      <div className="container">
        <div className="demo-header">
          <span className="badge">LIVE INTERACTIVE DEMO</span>
          <h2>Experience the Power of TaskFlow</h2>
          <p>
            Don't take our word for it. Play with our live task board below! Create new items, drag them across stages, and see how smooth collaboration can be.
          </p>
        </div>

        {/* Kanban Board Container */}
        <div className="kanban-board-container glass-card">
          <div className="kanban-actions-bar">
            <div>
              <h3>Workspace Board</h3>
              <p>Try dragging cards or using the action buttons.</p>
            </div>
            
            {!showAddForm ? (
              <button onClick={() => setShowAddForm(true)} className="btn btn-primary btn-sm">
                <Plus size={16} /> Create Task
              </button>
            ) : (
              <button onClick={() => setShowAddForm(false)} className="btn btn-secondary btn-sm">
                Cancel
              </button>
            )}
          </div>

          {/* Add Task Form */}
          {showAddForm && (
            <form onSubmit={handleAddTask} className="add-task-form">
              <div className="form-group-row">
                <div className="form-group">
                  <label htmlFor="task-title">Task Title</label>
                  <input 
                    id="task-title"
                    type="text" 
                    placeholder="e.g. Design homepage hero"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="task-priority">Priority</label>
                  <select 
                    id="task-priority"
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as Task['priority'])}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="task-desc">Description</label>
                <textarea 
                  id="task-desc"
                  placeholder="Summarize the core subtasks or deliverables..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                />
              </div>
              <button type="submit" className="btn btn-primary">
                Add to Backlog
              </button>
            </form>
          )}

          {/* Columns Grid */}
          <div className="kanban-columns-grid">
            {renderColumn('todo', 'Backlog', 'glow-indigo')}
            {renderColumn('in_progress', 'In Progress', 'glow-purple')}
            {renderColumn('review', 'In Review', 'glow-pink')}
            {renderColumn('done', 'Completed', 'glow-emerald')}
          </div>
        </div>
      </div>
    </section>
  );
}
