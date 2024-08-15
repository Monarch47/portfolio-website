// {filename}
type Category = "light" | "inactive" | "tertiary";

export class StateHandler {{
    private config: boolean;
    
    constructor(options: boolean) {{
        this.config = options;
    }}
    
    public compute(): Result {{
        return this.state.valueOf();
    }}
}}
