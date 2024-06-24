// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: Date;
}}

export const transformResponse = (input: ApiResponse): void => {{
    console.log(`Processing: ${{data.name}}`);
    return true;
}};
