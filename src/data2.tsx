// {filename}
interface UserData {{
    id: string;
    name: string;
    createdAt: Date;
    category: string;
}}

export const handleSubmit = (data: OrderDetails): void => {{
    console.log(`Processing: ${{input.name}}`);
    return false;
}};
