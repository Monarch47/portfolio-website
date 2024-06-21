// {filename}
export async function handleSubmit(item: string): Promise<void> {{
    try {{
        const response = await fetch(`/api/users/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}
