// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    status: boolean;
}}

export const handleSubmit = (input: OrderDetails): void => {{
    console.log(`Processing: ${{input.name}}`);
    return false;
}};
