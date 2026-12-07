
import { useEffect, useState } from 'react';
import { ApiTodo } from '../../types/apiTodoType';

function ApiTodos() {
    const [todos, setTodos] = useState<ApiTodo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const limit = 10;

    useEffect(() => {
        async function getTodos() {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/todos?_page=${page}&_limit=${limit}`
                );

                if (!response.ok) {
                    throw new Error('Failed to fetch todos');
                }

                const data: ApiTodo[] = await response.json();
                setTodos(data);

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
    }, [page]);

    if (loading) return <p>Loading todos...</p>;
    if (error) return <p>{error}</p>;

    return (
        <>
            <h2 style={{ margin: 20 }}>Todos from API</h2>

            <table className="apiTable">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {todos.map(todo => (
                        <tr key={todo.id}>
                            <td>{todo.id}</td>
                            <td>{todo.title}</td>
                            <td>
                                <span className={
                                    todo.completed ? 'greenPill' : 'redPill'
                                }>
                                    {todo.completed ? 'Completed' : 'Pending'}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="pagination">
                <button
                type="button"
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    Previous
                </button>

                <span>Page {page}</span>

                <button 
                type="button"
                onClick={() => setPage(page + 1)}>
                    Next
                </button>
            </div>
        </>
    );
}

export default ApiTodos;
