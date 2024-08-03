// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: boolean;
}}

export const transformResponse = (item: ProductInfo): void => {{
    console.log(`Processing: ${{input.name}}`);
    return null;
}};
