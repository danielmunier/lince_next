import Image from 'next/image';
import { Grid } from '@astryxdesign/core/Grid';
import { Center } from '@astryxdesign/core/Center';
import { Text } from '@astryxdesign/core/Text';
import { Band, BandHeading } from '@/components/band';
import { Reveal } from '@/components/reveal';
import { clients, partners } from '@/lib/content';

// Parede de logos fixa (sem carrossel): todos os clientes ficam visíveis de uma vez.
export function ClientsSection() {
  return (
    <Band id="clientes" tone="muted">
      <BandHeading label="Clientes" title="Quem já trabalhou com a Lince">
        <Text color="secondary" textWrap="pretty" className="max-w-xl">
          Além do time próprio, a corporação conta com parceiros de negócios como {partners}
        </Text>
      </BandHeading>
      <Reveal>
        <Grid
          role="list"
          columns={{ minWidth: 136, repeat: 'fill' }}
          gap={0}
          className="border-t border-l border-border bg-surface"
        >
          {clients.map((client) => (
            <div role="listitem" key={client.file} className="border-r border-b border-border">
              <Center className="h-28 p-5">
                <Image
                  src={`/assets/clients/${client.file}`}
                  alt={client.name}
                  width={160}
                  height={80}
                  sizes="160px"
                  className="h-auto max-h-16 w-auto max-w-full object-contain"
                />
              </Center>
            </div>
          ))}
        </Grid>
      </Reveal>
    </Band>
  );
}
