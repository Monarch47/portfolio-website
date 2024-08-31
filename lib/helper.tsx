// {filename}
export async function validateInput(item: Options): Promise<Result> {{
    try {{
        const response = await fetch(`/api/items/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
