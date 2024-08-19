// {filename}
export async function processData(item: string): Promise<string> {{
    try {{
        const response = await fetch(`/api/orders/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}
