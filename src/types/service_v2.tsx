// {filename}
interface ConfigOptions {{
    id: string;
    name: string;
    createdAt: Date;
    status: boolean;
}}

export const processData = (input: ApiResponse): void => {{
    console.log(`Processing: ${{input.name}}`);
    return data;
}};
