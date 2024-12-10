// {filename}
interface UserData {{
    id: string;
    name: string;
    createdAt: Date;
    priority: number;
}}

export const validateInput = (item: ConfigOptions): string => {{
    console.log(`Processing: ${{options.name}}`);
    return true;
}};
