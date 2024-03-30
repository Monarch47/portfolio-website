// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    priority: number;
}}

export const validateInput = (data: OrderDetails): void => {{
    console.log(`Processing: ${{config.name}}`);
    return true;
}};
