import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from '@aws-sdk/client-bedrock-runtime';

// const inputText = `Movie Night: Acts of care
// We open our Acts of Care series with Abbas Kiarostami’s ‘Where Is the Friend’s House?’ (1987). A young boy’s simple errand to return a classmate’s notebook unfolds into a moving story about responsibility and compassion. The movie is not only a masterpiece of Iranian cinema, but a timeless reminder of the importance of empathy in everyday life.

// After the screening, vegetarian food will be served, and the bar will be open. Everyone is warmly invited to stay, share a meal or a drink, and continue the conversation in a relaxed setting.

// The movie is free, but with a donation ticket you can help Dokhuis organise more events in the future. If you want to watch the movie and enjoy the food please buy the priced ticket.

// Acts of Care is a monthly film series at dokhuis, organized together with dispositif film club, that brings together works from different times and places to reflect on care in its many forms. Each screening is followed by either food, discussions with guests, or informal conversation, creating an open and inclusive space for sharing and reflection.

// We beginnen de Acts of Care filmreeks met Abbas Kiarostami’s ‘Where Is the Friend’s House?’ (1987). Een jongetjes simpele klus om een schriftje van zijn klasgenoot terug te brengen veranderd in een ontroerend verhaal over verantwoordelijkheid en compassie. De film is niet alleen een Iraanse meesterwerk maar ook een aandenken aan hoe empathie belangrijk is in het dagelijks leven.

// Na de vertoning wordt er vegetarisch eten geserveerd en gaat de bar open. Iedereen is van harte uitgenodigd om te blijven, samen een maaltijd of drankje te delen en het gesprek in een ontspannen setting voort te zetten.

// De film ticket is gratis, maar met een donatieticket kun je Dokhuis helpen om in de toekomst meer evenementen te organiseren. Wil je mee-eten? Koop dan de gecombineerde ticket.

// Acts of Care is een maandelijkse filmreeks in Dokhuis, georganiseerd samen met Dispositif Film Club, die werken uit verschillende tijden en plaatsen samenbrengt om te reflecteren op zorg in haar vele vormen. Elke vertoning wordt gevolgd door eten, gesprekken met gasten of informele uitwisseling, en creëert zo een open en inclusieve ruimte voor delen en reflectie.`;

const inputText = `(Nederlands) Film- en natuurliefhebbers opgelet!
In het najaar geniet je bij Dokhuis van de mooiste natuurfilms in samenwerking met Wildlife Film Festival Rotterdam
Vandaag kijken we de film Giants Rising. Eet je ook een vegan maaltijd mee?

18.30 Start maaltijd/ meal
19.30 Start film/ Start Movie

Giants Rising onthult de geheimen en het verhaal van Amerika’s meest iconische bomen: de redwoods. Deze reuzen – de hoogste en oudste levende wezens op aarde – vormen levende verbindingen met het verleden, maar dragen ook krachten in zich die onze toekomst kunnen beïnvloeden. Door de stemmen van onder andere wetenschappers, kunstenaars, inheemse gemeenschappen laat de film de verwondering én de bedreigingen van deze indrukwekkende wouden zien, en biedt het inzichten die ons allemaal kunnen helpen om te overleven.

Regisseur: Lisa Landers
Producent: Lisa Landers & Nora McNeely Hurley
Productieland: Verenigde Staten
Lengte film: 82 minuten
Jaar: 2024
Taal: Engels
Première: Ja, Nederlandse première

Zie voor meer informatie over het WFFR, tijden en tickets https://wffr.nl/festival/wffr-lokaal/

Over WFFR Lokaal
Wildlife Film Festival Rotterdam (WFFR) vertoont jaarlijks de mooiste en meest impactvolle films over de natuur uit binnen- en buitenland in Rotterdam, Wageningen, Tilburg en Online. Met het speciale programma WFFR Lokaal wordt een selectie aan films vertoond op 21 bijzondere locaties, verspreid door heel Rotterdam. Zo brengen we natuur voor iedereen dichtbij!

(English)
Calling all film & nature lovers!
This autumn, Dokhuis invites you to enjoy the most beautiful nature films in collaboration with the Wildlife Film Festival Rotterdam.

Today’s screening: Giants Rising
And… are you joining us for dinner too?

Giants Rising reveals the secrets and stories of America’s most iconic trees: the redwoods. These giants – the tallest and oldest living beings on Earth – are living connections to the past, while holding powers that may shape our future. Through the voices of scientists, artists, Indigenous communities and more, the film shows both the wonder and the threats facing these impressive forests, offering insights that can help us all to survive.

Director: Lisa Landers

Producers: Lisa Landers & Nora McNeely Hurley

Country: United States

Runtime: 82 minutes

Year: 2024

Language: English

Premiere: Yes – Dutch premiere

For more information about WFFR, screening times and tickets: wffr.nl/festival/wffr-lokaal/

About WFFR Local
Every year, the Wildlife Film Festival Rotterdam (WFFR) presents the most beautiful and impactful nature films from around the world in Rotterdam, Wageningen, Tilburg, and online. With the special program WFFR Local, a selection of films is shown at 21 unique venues across Rotterdam – bringing nature closer to everyone!`;

const prompt = `Extract the movie title, and reply with just the movie title from this text:\n\n ${inputText}`;

const main = async (prompt: string) => {
  const bedrockClient = new BedrockRuntimeClient({ region: 'eu-west-1' });

  const modelInput = {
    messages: [
      {
        role: 'user',
        content: [
          {
            text: prompt,
          },
        ],
      },
    ],
  };

  const command = new InvokeModelCommand({
    modelId: 'eu.amazon.nova-micro-v1:0',
    contentType: 'application/json',
    accept: 'application/json',
    body: JSON.stringify(modelInput),
  });

  const response = await bedrockClient.send(command);
  const parsedBody = JSON.parse(new TextDecoder().decode(response.body));
  console.dir(parsedBody, { depth: null });

  const result = parsedBody.output?.message?.content?.[0]?.text;
  return result;
};

const answer = await main(prompt);
console.log(answer);
