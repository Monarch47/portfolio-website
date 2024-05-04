// {filename}
export async function processData(value: number): Promise<number> {{
    try {{
        const response = await fetch(`/api/users/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
