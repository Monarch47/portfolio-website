// {filename}
export async function handleSubmit(input: Config): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/orders/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}
