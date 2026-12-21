'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { VStack } from '@astryxdesign/core/VStack';
import { HStack } from '@astryxdesign/core/HStack';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading, Text } from '@astryxdesign/core/Text';
import { Link } from '@astryxdesign/core/Link';
import { Icon } from '@astryxdesign/core/Icon';
import { Button } from '@astryxdesign/core/Button';
import { TextInput } from '@astryxdesign/core/TextInput';
import { TextArea } from '@astryxdesign/core/TextArea';
import { AspectRatio } from '@astryxdesign/core/AspectRatio';
import { Band, BandHeading } from '@/components/band';
import { contact } from '@/lib/content';

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`;

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: ReactNode;
}) {
  return (
    <HStack gap={4} align="start" className="border-b border-border py-4">
      <VStack className="size-10 shrink-0 items-center justify-center bg-accent-bg text-on-accent">
        <Icon icon={icon} size="md" />
      </VStack>
      <VStack gap={1}>
        <Text type="label" weight="semibold" color="secondary" className="font-heading uppercase tracking-widest">
          {label}
        </Text>
        {children}
      </VStack>
    </HStack>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [missing, setMissing] = useState(false);

  // Sem servidor de e-mail: o envio abre o e-mail do visitante já preenchido.
  function handleSubmit(event: FormEvent<HTMLElement>) {
    event.preventDefault();
    if (!contact.email) return;
    if (!name.trim() || !message.trim()) {
      setMissing(true);
      return;
    }
    const body = [
      message.trim(),
      '',
      `Nome: ${name.trim()}`,
      email.trim() && `E-mail: ${email.trim()}`,
      phone.trim() && `Telefone: ${phone.trim()}`,
    ]
      .filter((line) => line !== '')
      .join('\n');
    const subject = `Contato pelo site: ${name.trim()}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  // Enquanto não houver e-mail, o formulário fica fora e o mapa ocupa a coluna dele.
  const hasEmail = contact.email !== null;

  const map = (
    <AspectRatio ratio={hasEmail ? 16 / 10 : 4 / 3} className="border border-border">
      <iframe
        src={mapSrc}
        title={`Mapa: ${contact.addressLines.join(', ')}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="size-full border-0"
      />
    </AspectRatio>
  );

  return (
    <Band id="contato" tone="muted">
      <BandHeading label="Contato" title="Fale com a Lince">
        <Text color="secondary" className="max-w-2xl">
          {hasEmail
            ? 'Conte o que você precisa. Respondemos por e-mail ou telefone.'
            : 'Ligue para a Lince ou visite o escritório no Centro do Rio.'}
        </Text>
      </BandHeading>

      <Grid columns={{ minWidth: 340, max: 2, repeat: 'fit' }} gap={10} align="start">
        <VStack gap={6}>
          <VStack className="border-t border-border-strong">
            <ContactRow icon={MapPin} label="Endereço">
              <Text>
                {contact.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </Text>
            </ContactRow>
            {contact.email ? (
              <ContactRow icon={Mail} label="E-mail">
                <Link href={`mailto:${contact.email}`} hasUnderline>
                  {contact.email}
                </Link>
              </ContactRow>
            ) : null}
            <ContactRow icon={Phone} label={contact.phones.length > 1 ? 'Telefones' : 'Telefone'}>
              <VStack gap={1}>
                {contact.phones.map((p) => (
                  <Link key={p.tel} href={`tel:${p.tel}`} hasUnderline>
                    {p.label}
                  </Link>
                ))}
              </VStack>
            </ContactRow>
          </VStack>
          {hasEmail ? map : null}
        </VStack>

        {hasEmail ? (
          <VStack
            as="form"
            gap={5}
            onSubmit={handleSubmit}
            className="border border-border-strong border-t-4 border-t-accent-bg bg-surface p-6 md:p-8"
          >
            <Heading level={3} className="uppercase tracking-wide">
              Envie uma mensagem
            </Heading>
            <TextInput label="Nome completo" value={name} onChange={setName} autoComplete="name" isRequired />
            <Grid columns={{ minWidth: 200, max: 2, repeat: 'fit' }} gap={4}>
              <TextInput label="E-mail" type="email" value={email} onChange={setEmail} autoComplete="email" isOptional />
              <TextInput
                label="Telefone"
                type="tel"
                value={phone}
                onChange={setPhone}
                autoComplete="tel"
                placeholder="(21) 99999-9999"
                isOptional
              />
            </Grid>
            <TextArea
              label="Mensagem"
              value={message}
              onChange={setMessage}
              rows={5}
              placeholder="Como podemos ajudar?"
              isRequired
              status={missing && !message.trim() ? { type: 'error', message: 'Escreva sua mensagem.' } : undefined}
            />
            {missing && !name.trim() ? (
              <Text color="secondary" className="text-error">
                Preencha seu nome para enviar.
              </Text>
            ) : null}
            <Button label="Enviar mensagem" variant="primary" size="lg" type="submit" width="100%" />
            <Text type="supporting" color="secondary">
              O botão abre o seu programa de e-mail com a mensagem pronta para {contact.email}.
            </Text>
          </VStack>
        ) : (
          map
        )}
      </Grid>
    </Band>
  );
}
