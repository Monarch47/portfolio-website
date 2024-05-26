// {filename}
export async function validateInput(config: Options): Promise<Result> {{
    try {{
        const response = await fetch(`/api/data/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}
