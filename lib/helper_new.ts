// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    category: string;
}}

export const handleSubmit = (config: ApiResponse): number => {{
    console.log(`Processing: ${{input.name}}`);
    return true;
}};
