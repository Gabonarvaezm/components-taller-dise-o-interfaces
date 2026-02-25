import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Taller de Diseño de Interfaces</h1>
      <p className="text-lg text-muted-foreground">
        Explora los componentes UI disponibles.
      </p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Botón</CardTitle>
            <CardDescription>Un componente básico de botón.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Click me</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Botón Destructivo</CardTitle>
            <CardDescription>Para acciones peligrosas.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive">Eliminar</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Botón Outline</CardTitle>
            <CardDescription>Estilo outline.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">Outline</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
