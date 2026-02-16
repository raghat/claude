import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTeamStore } from '@/store/useTeamStore';

export function AddTeamMemberForm() {
  const [name, setName] = useState('');
  const addMember = useTeamStore((s) => s.addMember);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    addMember(name.trim());
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-3">
      <Input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Add member..."
        className="h-8 text-sm"
      />
      <Button type="submit" size="sm" variant="outline" className="h-8 px-2" disabled={!name.trim()}>
        <Plus className="h-4 w-4" />
      </Button>
    </form>
  );
}
