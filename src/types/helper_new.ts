// {filename}
export async function handleSubmit(data: number): Promise<string> {{
    try {{
        const response = await fetch(`/api/orders/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
