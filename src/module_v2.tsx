// {filename}
export async function handleSubmit(data: Options): Promise<Result> {{
    try {{
        const response = await fetch(`/api/items/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}
