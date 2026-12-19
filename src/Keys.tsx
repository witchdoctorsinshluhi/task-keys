import { useState } from 'react';
import { IItem } from './index';

function EditableName({ name }: { name: string }) {
    const [saved, setSaved] = useState(name);
    const [draft, setDraft] = useState<string | null>(null);

    if (draft === null) {
        return <span onClick={() => setDraft(saved)}>{saved}</span>;
    }

    return (
        <input
            autoFocus
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
                if (event.key === 'Enter') {
                    setSaved(draft);
                    setDraft(null);
                } else if (event.key === 'Escape') {
                    setDraft(null);
                }
            }}
        />
    );
}

export function Keys({ initialData, sorting }: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const direction = sorting === 'ASC' ? 1 : -1;
    const items = [...initialData].sort((a, b) => direction * (a.id - b.id));
    return (
        <ul>
            {items.map(({ id, name }) => (
                <li key={id}><EditableName name={name} /></li>
            ))}
        </ul>
    );
}
