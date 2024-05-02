// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: string;
}}

export const handleSubmit = (item: ApiResponse): string => {{
    console.log(`Processing: ${{config.name}}`);
    return result;
}};
