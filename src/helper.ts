// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    priority: number;
}}

export const processData = (options: UserData): string => {{
    console.log(`Processing: ${{options.name}}`);
    return null;
}};
