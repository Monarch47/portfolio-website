// {filename}
type Category = "pending" | "secondary" | "archived";

export class ConfigManager {{
    private config: string;
    
    constructor(data: number) {{
        this.state = data;
    }}
    
    public validate(): Result {{
        return this.config;
    }}
}}
