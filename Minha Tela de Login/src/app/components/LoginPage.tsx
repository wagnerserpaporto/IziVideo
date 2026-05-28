import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Play, Mail, Lock, Eye, EyeOff } from "lucide-react"; 
import { fazerLoginComGoogle } from "../../registro";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt with:", { email, password, rememberMe });
  }; 
  
  const lidarComCliqueGoogle = async () => {
    const usuario = await fazerLoginComGoogle();
    if (usuario) {
      window.location.href = "/pagina-inicial"; 
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-zinc-950">
      {/* Left side - Login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo and brand */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
              IziVideo
            </span>
          </div>

          <Card className="border-zinc-800 bg-zinc-900">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-white">Bem-vindo de volta</CardTitle>
              <CardDescription className="text-zinc-400">
                Entre com suas credenciais para acessar sua conta
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-zinc-200">E-mail</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-zinc-200">Senha</Label>
                    <a href="#" className="text-sm text-purple-400 hover:text-purple-300">
                      Esqueceu a senha?
                    </a>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-zinc-500" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-zinc-500 hover:text-zinc-300"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  />
                  <Label
                    htmlFor="remember"
                    className="text-sm font-normal cursor-pointer text-zinc-300"
                  >
                    Lembrar de mim
                  </Label>
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white">
                  Entrar
                </Button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-zinc-700" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-zinc-900 px-2 text-zinc-500">
                    ou continue com
                  </span>
                </div>
              </div>

              <Button variant="outline" type="button" onClick={lidarComCliqueGoogle} className="w-full bg-zinc-800 border-zinc-700 text-white hover:bg-zinc-750">
                <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                Google
              </Button>
            </CardContent>
            <CardFooter>
              <p className="text-sm text-zinc-400 text-center w-full">
                Não tem uma conta?{" "}
                <a href="#" className="text-purple-400 hover:text-purple-300 underline font-medium">
                  Cadastre-se gratuitamente
                </a>
              </p>
            </CardFooter>
          </Card>

          <p className="text-xs text-center text-zinc-500 mt-8">
            Ao continuar, você concorda com nossos{" "}
            <a href="#" className="text-zinc-400 underline hover:text-zinc-300">
              Termos de Serviço
            </a>{" "}
            e{" "}
            <a href="#" className="text-zinc-400 underline hover:text-zinc-300">
              Política de Privacidade
            </a>
          </p>
        </div>
      </div>

      {/* Right side - Image/Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-red-700/20 via-purple-800/20 to-blue-700/20 relative overflow-hidden">
        <div className="absolute inset-0 bg-zinc-950">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMHN0cmVhbWluZyUyMGNpbmVtYXxlbnwxfHx8fDE3Nzk5ODQyNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Video streaming"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center p-12 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-red-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-2xl">
            <Play className="w-10 h-10 text-white fill-white" />
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
            Milhões de vídeos ao seu alcance
          </h2>
          <p className="text-lg text-zinc-400 max-w-md">
            Assista, compartilhe e descubra conteúdo incrível de criadores ao redor do mundo
          </p>
          <div className="mt-12 grid grid-cols-3 gap-8 w-full max-w-lg">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-red-500 to-purple-500 bg-clip-text text-transparent">
                10M+
              </div>
              <div className="text-sm text-zinc-500 mt-1">Vídeos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                5M+
              </div>
              <div className="text-sm text-zinc-500 mt-1">Criadores</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-red-500 bg-clip-text text-transparent">
                50M+
              </div>
              <div className="text-sm text-zinc-500 mt-1">Usuários</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
