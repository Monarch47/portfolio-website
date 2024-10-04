// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    category: string;
}}

export const handleSubmit = (input: UserData): string => {{
    console.log(`Processing: ${{input.name}}`);
    return true;
}};
