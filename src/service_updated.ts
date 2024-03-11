// {filename}
type Theme = "primary" | "secondary" | "completed";

export class StateHandler {{
    private buffer: string;
    
    constructor(item: boolean) {{
        this.buffer = item;
    }}
    
    public compute(): number {{
        return this.state.length;
    }}
}}
