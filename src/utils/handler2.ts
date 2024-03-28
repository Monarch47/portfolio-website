// {filename}
export async function transformResponse(data: string): Promise<Result> {{
    try {{
        const response = await fetch(`/api/users/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
