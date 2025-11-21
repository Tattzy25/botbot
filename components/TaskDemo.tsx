'use client';

import { experimental_useObject as useObject } from '@ai-sdk/react';
import {
  Task,
  TaskItem,
  TaskItemFile,
  TaskTrigger,
  TaskContent,
} from '@/components/ai-elements/task';
import { Button } from '@/components/ui/button';
import { tasksSchema } from '@/app/api/agent/route';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiCss,
  SiHtml5,
  SiJson,
  SiMarkdown,
} from '@icons-pack/react-simple-icons';
import { z } from 'zod';
import { useState } from 'react';

const iconMap = {
  react: { component: SiReact, color: '#149ECA' },
  typescript: { component: SiTypescript, color: '#3178C6' },
  javascript: { component: SiJavascript, color: '#F7DF1E' },
  css: { component: SiCss, color: '#1572B6' },
  html: { component: SiHtml5, color: '#E34F26' },
  json: { component: SiJson, color: '#000000' },
  markdown: { component: SiMarkdown, color: '#000000' },
};

type TaskItemType = z.infer<typeof tasksSchema>['tasks'][0]['items'][0];
type TaskType = z.infer<typeof tasksSchema>['tasks'][0];

const commonTasks = [
  'React component development',
  'Full-stack web application',
  'API development and testing',
  'Database schema design',
  'Authentication system implementation',
  'File upload functionality',
  'Real-time chat feature',
  'Payment integration',
];

export default function TaskDemo() {
  const { object, submit, isLoading } = useObject({
    api: '/api/agent',
    schema: tasksSchema,
  });

  const [currentTaskType, setCurrentTaskType] = useState<string>('');

  const handleSubmit = (taskType: string) => {
    setCurrentTaskType(taskType);
    submit({ prompt: taskType });
  };

  const renderTaskItem = (item: TaskItemType, index: number) => {
    if (item?.type === 'file' && item.file) {
      const iconInfo = iconMap[item.file.icon as keyof typeof iconMap];
      if (iconInfo) {
        const IconComponent = iconInfo.component;
        return (
          <span className="inline-flex items-center gap-1" key={index}>
            {item.text}
            <TaskItemFile>
              <IconComponent
                color={item.file.color || iconInfo.color}
                className="size-4"
              />
              <span>{item.file.name}</span>
            </TaskItemFile>
          </span>
        );
      }
    }
    return item?.text || '';
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 mb-4 flex-wrap">
        <Button
          onClick={() => handleSubmit(commonTasks[0])}
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          React Dev
        </Button>
        <Button
          onClick={() => handleSubmit(commonTasks[1])}
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          Full-Stack
        </Button>
        <Button
          onClick={() => handleSubmit(commonTasks[2])}
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          API Dev
        </Button>
        <Button
          onClick={() => handleSubmit(commonTasks[3])}
          disabled={isLoading}
          variant="outline"
          size="sm"
        >
          Database
        </Button>
      </div>
      
      <div className="rounded-lg border bg-card text-card-foreground">
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-4">
            {currentTaskType ? `Tasks for: ${currentTaskType}` : 'Select a task type to generate workflow'}
          </h3>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {isLoading && !object && (
              <div className="text-muted-foreground text-center py-8">
                Generating realistic tasks...
              </div>
            )}
            
            {object?.tasks?.map((task: TaskType, taskIndex: number) => (
              <Task key={taskIndex} defaultOpen={taskIndex === 0}>
                <TaskTrigger title={task.title || 'Loading...'} />
                <TaskContent>
                  {task.items?.map((item: TaskItemType, itemIndex: number) => (
                    <TaskItem key={itemIndex}>
                      {renderTaskItem(item, itemIndex)}
                    </TaskItem>
                  ))}
                </TaskContent>
              </Task>
            ))}
            
            {!isLoading && !object && (
              <div className="text-muted-foreground text-center py-8">
                No tasks generated yet. Click a button above to start.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
