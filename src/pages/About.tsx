import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Target, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="gradient-hero py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold text-foreground mb-6">
              Sobre a Pequenos Encantos
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Somos apaixonados por moda infantil e dedicados a oferecer o melhor
              para os seus pequenos.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Nossa História
            </h2>
            <div className="prose prose-lg text-muted-foreground space-y-4">
              <p>
                A Pequenos Encantos nasceu do desejo de oferecer roupas infantis
                de qualidade, confortáveis e estilosas para pais que buscam o
                melhor para seus filhos.
              </p>
              <p>
                Com anos de experiência no mercado de moda infantil, selecionamos
                cuidadosamente cada peça do nosso catálogo, priorizando tecidos
                macios, durabilidade e designs encantadores que fazem os olhos dos
                pequenos brilharem.
              </p>
              <p>
                Acreditamos que cada criança merece se sentir especial e confortável
                em suas roupas, seja para brincar, estudar ou em ocasiões especiais.
                Por isso, nossa coleção é pensada para atender diferentes momentos
                do dia a dia infantil.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Nossos Valores
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="gradient-card">
                <CardContent className="p-8 text-center">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    Amor e Cuidado
                  </h3>
                  <p className="text-muted-foreground">
                    Cada peça é escolhida com carinho, pensando no bem-estar e
                    felicidade dos pequenos.
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card">
                <CardContent className="p-8 text-center">
                  <div className="bg-secondary/50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Target className="w-8 h-8 text-secondary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    Qualidade
                  </h3>
                  <p className="text-muted-foreground">
                    Trabalhamos apenas com fornecedores confiáveis e materiais de
                    primeira qualidade.
                  </p>
                </CardContent>
              </Card>

              <Card className="gradient-card">
                <CardContent className="p-8 text-center">
                  <div className="bg-accent/50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-accent-foreground" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    Atendimento
                  </h3>
                  <p className="text-muted-foreground">
                    Nossa equipe está sempre pronta para ajudar e garantir sua
                    satisfação.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
