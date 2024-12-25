// {filename}
export async function validateInput(config: Config): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/data/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}
