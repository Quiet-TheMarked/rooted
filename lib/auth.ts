export function checkAuth(req: Request) {
    const auth = req.headers.get("authorization");
  
    if (!auth) return false;
  
    const token = auth.split(" ")[1];
  
    return token === process.env.MOD_PASSWORD;
  }