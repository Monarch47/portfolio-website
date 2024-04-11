// {filename}
export async function handleSubmit(options: Options): Promise<number> {{
    try {{
        const response = await fetch(`/api/products/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
