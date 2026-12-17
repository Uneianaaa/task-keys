import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draft, setDraft] = useState<string>('');

    const sortedItems = [...items].sort((a, b) =>
        sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const startEdit = (item: IItem) => {
        setEditingId(item.id);
        setDraft(item.name);
    };

    const saveEdit = () => {
        if (editingId === null) return;
        setItems((prev) =>
            prev.map((item) =>
                item.id === editingId ? { ...item, name: draft } : item,
            ),
        );
        setEditingId(null);
        setDraft('');
    };

    const cancelEdit = () => {
        setEditingId(null);
        setDraft('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            saveEdit();
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    };

    return (
        <div>
            {sortedItems.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            onKeyDown={handleKeyDown}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => startEdit(item)}>{item.name}</span>
                    )}
                </div>
            ))}
        </div>
    );
}
