import { useEffect, useState } from 'react';

type ApiTodo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
};

function ApiTodos() {
    const [todos, setTodos] = useState<ApiTodo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function getTodos() {
            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/todos'
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch todos');
                }

                const data: ApiTodo[] = await response.json();

                setTodos(data.slice(0, 30));

            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Something went wrong'
                );
            } finally {
                setLoading(false);
            }
        }

        getTodos();
    }, []);

    if (loading) {
        return <p>Loading todos...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return ( 
        <>
    <h2 style={{margin:20}}>Todos from API</h2>
        <div className='apiWrapper'>
           

            {todos.map(todo => (
                <div key={todo.id} id="apiPost">
                    <span>{todo.id}</span>
                    <p>{todo.title}</p>

                    <span className={todo.completed ? 'greenPill': 'redPill'}>
                        {todo.completed ? ' Completed' : ' Pending'}
                    </span>
                </div>
            ))}
        </div>
        </>
    );
}

export default ApiTodos;
