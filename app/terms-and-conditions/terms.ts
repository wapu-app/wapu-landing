// Replaced by an image in the page so the address never appears as text.
export const EMAIL_TOKEN = "{email}";

export type Block = string | { list: string[] } | { h3: string } | { h4: string };
export type Section = { title: string; blocks: Block[] };
export type Terms = { title: string; updated: string; back: string; sections: Section[] };

export const TERMS: Record<"es" | "en", Terms> = {
  es: {
    title: "Términos de Servicio",
    updated: "Última actualización: 11 de diciembre de 2026",
    back: "← Volver al inicio",
    sections: [
      {
        title: "1. Descripción general de la Plataforma",
        blocks: [
          "La plataforma WapuPay (la “Plataforma”) es una plataforma tecnológica que permite a empresas (los “Clientes”) gestionar y ejecutar pagos internacionales a sus proveedores y otros beneficiarios. La Plataforma recibe órdenes de pago del Cliente —en forma directa o mediante una integración con los sistemas propios del Cliente—, las valida y las ejecuta a través de proveedores de pago y de conversión de divisas de terceros.",
          "La ejecución y la liquidación de los pagos, incluida cualquier conversión de divisas que requieran, están a cargo de esos proveedores de terceros, conforme a las instrucciones del Cliente. WapuPay no mantiene fondos de los Clientes a su propio nombre y no es parte de la relación comercial entre el Cliente y sus beneficiarios.",
          "La Plataforma puede incluir funciones automatizadas, incluidas funciones basadas en inteligencia artificial, que asisten al Cliente en el uso de la Plataforma. Estas funciones no ejecutan, aprueban ni autorizan pagos.",
          "Al acceder a la Plataforma o utilizarla, el Cliente y cada una de las personas a las que autorice a utilizarla (los “Usuarios”) aceptan quedar obligados por estos Términos de Servicio (los “Términos”). Cuando el Cliente haya firmado un acuerdo comercial con WapuPay, ese acuerdo prevalece sobre estos Términos en caso de conflicto.",
          { h3: "1.1 Funcionamiento P2P y liberación de criptoactivos" },
          "La Plataforma funciona como un sistema P2P (de persona a persona). Las transferencias bancarias de cada operación no las envía WapuPay: las envían terceros que operan en la Plataforma (los “Pagadores”).",
          "WapuPay toma el comprobante de transferencia que envía el Pagador como prueba suficiente de que el pago se realizó. Corresponde al Usuario que inició la operación verificar en su cuenta bancaria si recibió el dinero.",
          "La Plataforma libera automáticamente los criptoactivos al Pagador 15 minutos después de que el Pagador confirma la operación enviando el comprobante.",
        ],
      },
      {
        title: "2. Jurisdicción legal",
        blocks: [
          "WapuPay es desarrollada y mantenida por una entidad establecida en la República Argentina. La Plataforma opera conforme a las leyes de la Argentina y no está destinada a dirigirse ni a ofrecerse en jurisdicciones donde su funcionamiento sea contrario a la ley local.",
        ],
      },
      {
        title: "3. Responsabilidad del Usuario y cumplimiento normativo",
        blocks: [
          "El Cliente es responsable de la exactitud y la integridad de las órdenes de pago que envía y de los datos de los beneficiarios que contienen —incluidos el monto, la moneda, los datos bancarios y la identificación—. Un pago ejecutado con datos incorrectos puede no ser reversible ni recuperable.",
          "El Cliente es responsable de la gestión de sus Usuarios: a quién se otorga acceso, con qué rol, y de mantener seguras sus credenciales y sus segundos factores de autenticación. Las acciones realizadas con las credenciales de un Usuario son atribuibles al Cliente.",
          "El Cliente declara que cuenta con una base legal para compartir con WapuPay los datos personales de sus beneficiarios y que les ha informado conforme lo exige la ley aplicable.",
          "Los Clientes y los Usuarios son los únicos responsables de asegurar que su uso de la Plataforma cumpla con todas las leyes y regulaciones aplicables en sus respectivas jurisdicciones. WapuPay no brinda asesoramiento legal, financiero ni impositivo. Los Clientes deben obtener su propio asesoramiento independiente antes de realizar cualquier operación.",
          "Los Usuarios reconocen que actúan por iniciativa propia y que WapuPay no solicita, promueve ni publicita ningún servicio en ninguna jurisdicción en particular.",
        ],
      },
      {
        title: "4. Restricciones y usos prohibidos",
        blocks: [
          "El Cliente se compromete a no utilizar la Plataforma para ninguna actividad ilícita, incluidas, entre otras:",
          {
            list: [
              "el lavado de activos o el financiamiento del terrorismo",
              "los pagos a personas o entidades sujetas a sanciones, o la elusión de sanciones o embargos",
              "el uso de fondos de origen ilícito, o de fondos de terceros sin su autorización",
              "el fraude o la manipulación de mercado",
              "cualquier conducta que infrinja la normativa financiera, cambiaria o de valores aplicable",
            ],
          },
          "WapuPay podrá solicitar información o documentación al Cliente y a sus Usuarios —incluida la verificación de identidad— y podrá retener la ejecución de órdenes mientras esa revisión esté pendiente. WapuPay se reserva el derecho de restringir o suspender el acceso a Clientes o Usuarios sospechados de realizar actividades prohibidas o ilícitas.",
        ],
      },
      {
        title: "5. Servicios y contenidos de terceros",
        blocks: [
          "La Plataforma depende de servicios de terceros, incluidos proveedores de pago y de conversión de divisas, proveedores de verificación de identidad, los sistemas propios del Cliente y proveedores de infraestructura en la nube. La disponibilidad, las condiciones, las comisiones, los límites, los canales de pago y los plazos de procesamiento de esos servicios son definidos por cada proveedor y pueden cambiar sin previo aviso. WapuPay no controla ni es responsable de los actos u omisiones de dichos terceros.",
          "La Plataforma también puede contener enlaces o referencias a sitios web o servicios de terceros. WapuPay no controla ni es responsable de su contenido, exactitud o prácticas. El acceso a cualquier servicio externo es bajo el exclusivo riesgo del usuario.",
        ],
      },
      {
        title: "6. Ausencia de asesoramiento financiero; rol de los proveedores",
        blocks: [
          "WapuPay no brinda asesoramiento de inversión, financiero ni de trading. Toda información presentada a través de la Plataforma —incluidos tipos de cambio, comisiones estimadas y saldos— tiene fines exclusivamente operativos e informativos.",
          "WapuPay no es un banco ni una entidad financiera, no recibe depósitos y no presta servicios de corretaje ni de cambio. La ejecución de los pagos, la conversión entre monedas y la tenencia de saldos están a cargo de los proveedores de terceros mencionados en la Sección 1.",
        ],
      },
      {
        title: "7. Privacidad y tratamiento de datos",
        blocks: [
          "WapuPay trata los datos personales de los Usuarios conforme a su Política de Privacidad.",
          "Respecto de los datos personales de los beneficiarios que envía el Cliente, WapuPay los trata por cuenta del Cliente y únicamente para cumplir sus instrucciones y prestar los servicios de la Plataforma. El Cliente es responsable de esos datos y de haber informado a los beneficiarios.",
        ],
      },
      {
        title: "8. Exclusión de garantías",
        blocks: [
          "La Plataforma y todos los servicios asociados se proveen “tal cual” y “según disponibilidad”, sin garantías de ningún tipo, expresas ni implícitas.",
          "WapuPay no formula declaraciones ni otorga garantías respecto de la disponibilidad, confiabilidad, exactitud o seguridad de la Plataforma. WapuPay no garantiza que un determinado canal de pago, moneda o corredor continúe disponible, ya que los proveedores pueden modificarlos o discontinuarlos. Los plazos de procesamiento y acreditación dependen de los proveedores y de los bancos receptores.",
          "El contenido producido por funciones automatizadas puede contener errores y debe ser verificado por el Cliente antes de basarse en él.",
        ],
      },
      {
        title: "9. Limitación de responsabilidad",
        blocks: [
          "En la máxima medida permitida por la ley aplicable, WapuPay, sus afiliadas, desarrolladores o personas asociadas no serán responsables por daños, pérdidas o costos, directos o indirectos, derivados del uso o de la imposibilidad de uso de la Plataforma, incluidos el lucro cesante, la pérdida de datos o el daño a la reputación.",
          "En particular, WapuPay no será responsable por pérdidas derivadas de:",
          {
            list: [
              "errores, omisiones o inexactitudes en las órdenes o los datos enviados por el Cliente o sus sistemas",
              "demoras, rechazos, devoluciones o fallas atribuibles a los proveedores, a los bancos intermediarios o receptores, o a los sistemas del Cliente",
              "acciones realizadas con las credenciales de los Usuarios del Cliente",
              "variaciones en los tipos de cambio entre la creación de una orden y su ejecución",
            ],
          },
        ],
      },
      {
        title: "10. Modificaciones",
        blocks: [
          "WapuPay podrá modificar o actualizar estos Términos en cualquier momento. La versión actualizada se publicará en la Plataforma y entrará en vigor inmediatamente a partir de su publicación. Los cambios sustanciales también se notificarán a los Clientes a través de la Plataforma o por correo electrónico. El uso continuado de la Plataforma implica la aceptación de los Términos modificados.",
        ],
      },
      {
        title: "11. Ley aplicable",
        blocks: [
          "Estos Términos se rigen e interpretan de conformidad con las leyes de la República Argentina.",
          "Toda controversia derivada de estos Términos o relacionada con ellos será sometida a los tribunales competentes de la Ciudad de Buenos Aires, Argentina.",
        ],
      },
      {
        title: "12. Acceso transfronterizo y ausencia de oferta",
        blocks: [
          "La Plataforma se pone a disposición como una plataforma tecnológica desarrollada y mantenida por una entidad argentina. No está dirigida ni destinada a ser utilizada por ninguna persona o entidad en ninguna jurisdicción donde su publicación, su disponibilidad o su uso sean contrarios a la ley o la regulación aplicable.",
          "El acceso a la Plataforma o su uso desde fuera de la Argentina no constituye una solicitud, oferta o invitación a realizar ninguna actividad regulada en la jurisdicción del usuario. Los usuarios que decidan acceder a la Plataforma desde otros lugares lo hacen por iniciativa propia y son los únicos responsables del cumplimiento de las leyes locales.",
          { h3: "12.1 Servicios a Clientes establecidos o ubicados en la Unión Europea (UE)" },
          { h4: "1. Alcance y naturaleza del servicio" },
          "La liquidación de pagos a través de la Plataforma puede involucrar criptoactivos gestionados por proveedores de terceros. WapuPay no está autorizada a prestar servicios de criptoactivos en la Unión Europea (“UE”) conforme al Reglamento (UE) 2023/1114 del Parlamento Europeo y del Consejo, de 31 de mayo de 2023, relativo a los mercados de criptoactivos (“MiCAR”), ni mantiene un domicilio social en ningún Estado miembro de la UE.",
          "En consecuencia, WapuPay no ofrece, promueve ni comercializa servicios de criptoactivos en la UE. La prestación de servicios a clientes establecidos o ubicados en la UE solo podrá tener lugar cuando dicho servicio se inicie por iniciativa exclusiva del cliente, conforme al artículo 61 de MiCAR (“Exención por solicitud inversa”).",
          { h4: "2. Declaración del usuario" },
          "Al acceder a los servicios de WapuPay o utilizarlos desde la UE, el usuario declara y confirma expresamente que:",
          "a) ha iniciado el contacto con WapuPay por su propia y exclusiva iniciativa, sin que WapuPay ni ninguna persona que actúe en su nombre o tenga vínculos estrechos con ella le haya solicitado, promovido, publicitado, invitado u ofrecido ningún servicio;",
          "b) sabe que WapuPay no está autorizada en la UE como Proveedor de Servicios de Criptoactivos (“CASP”, por sus siglas en inglés) y que cualquier servicio que preste WapuPay se limitará estrictamente a los casos comprendidos en la exención del artículo 61 de MiCAR;",
          "c) entiende que WapuPay puede conservar registros escritos o electrónicos que acrediten que el acceso o la prestación del servicio se iniciaron por su propia y exclusiva iniciativa, incluida información como la fecha, el canal de comunicación, la dirección IP, el país de residencia declarado y cualquier otro dato de cumplimiento pertinente;",
          "d) reconoce que WapuPay solo podrá ofrecer, en su caso, criptoactivos o servicios del mismo tipo que los solicitados originalmente por iniciativa propia del usuario, conforme a los requisitos de MiCAR.",
          { h4: "3. Restricciones de comercialización y distribución" },
          "Ni WapuPay, ni sus afiliadas, ni ninguna persona que actúe en su nombre solicitarán, promoverán, publicitarán ni distribuirán materiales de marketing sobre sus servicios a personas establecidas o ubicadas en la UE.",
          "Se entiende por “promoción” o “solicitud”, entre otras, cualquier comunicación dirigida o pública realizada en la UE, como anuncios, campañas en redes sociales, comunicados de prensa, banners, boletines, programas de afiliados, patrocinios o medios equivalentes.",
          { h4: "4. Limitación del acceso" },
          "WapuPay podrá implementar medidas de geolocalización o de verificación para restringir el acceso de usuarios ubicados en la UE que no hayan iniciado el contacto de forma individual y voluntaria.",
          "WapuPay se reserva el derecho de denegar o suspender el acceso a sus servicios siempre que existan dudas razonables sobre la iniciativa exclusiva del usuario o sobre el cumplimiento de las condiciones establecidas en esta sección.",
          { h4: "5. Confidencialidad de la información" },
          "Todo material o información que WapuPay comparta con un usuario ubicado en la UE al amparo de la Exención por solicitud inversa se considerará estrictamente confidencial y no podrá ser distribuido, copiado ni compartido con terceros sin el consentimiento previo y por escrito de WapuPay.",
        ],
      },
      {
        title: "13. Ausencia de establecimiento fuera de la Argentina",
        blocks: [
          "WapuPay no mantiene subsidiarias, sucursales ni oficinas fuera de la República Argentina.",
          "Cualquier manifestación en contrario por parte de terceros no está autorizada y carece de validez.",
        ],
      },
      {
        title: "14. Ausencia de asesoramiento financiero personalizado",
        blocks: [
          "WapuPay no brinda asesoramiento de inversión ni financiero personalizado.",
          "Las configuraciones operativas disponibles en la Plataforma son herramientas configuradas según las instrucciones del Cliente y no constituyen asesoramiento. Su uso queda a exclusivo criterio y responsabilidad del Cliente.",
        ],
      },
      {
        title: "15. Reconocimiento de riesgos",
        blocks: [
          "El Cliente reconoce que los pagos internacionales implican riesgos inherentes, entre ellos:",
          {
            list: [
              "variaciones en los tipos de cambio entre la creación de una orden y su ejecución —los tipos de cambio y las comisiones que se muestran de antemano son estimaciones, y el monto final es el que aplica el proveedor al momento de la ejecución—",
              "riesgos asociados a los proveedores de terceros y a los instrumentos que intervienen en la liquidación de los pagos",
              "demoras, rechazos o devoluciones por parte de los proveedores o de los bancos receptores",
              "la irreversibilidad de un pago una vez ejecutado",
              "vulnerabilidades tecnológicas de los sistemas involucrados",
            ],
          },
          "WapuPay no asume responsabilidad alguna por dichos riesgos más allá de lo establecido en estos Términos. Los Clientes solo deben realizar actividades que comprendan plenamente y cuyas consecuencias estén dispuestos a asumir.",
        ],
      },
      {
        title: "16. Conducta del Usuario y responsabilidad por las operaciones",
        blocks: [
          "El Cliente es el único responsable de cada orden de pago que crea, envía a través de sus propios sistemas o aprueba en la Plataforma.",
          "Las órdenes de pago se ejecutan conforme a la configuración de aprobación y ejecución establecida para el Cliente. El Cliente puede solicitar que esa configuración se modifique en cualquier momento.",
          "WapuPay no es contraparte de la operación subyacente entre el Cliente y sus beneficiarios y no media entre ellos. El Cliente debe asegurarse de que cada pago cumpla con las obligaciones aplicables en materia de prevención del lavado de activos, impositivas y regulatorias.",
        ],
      },
      {
        title: "17. Resolución de controversias y soporte",
        blocks: [
          `Toda consulta o controversia relativa a la Plataforma debe canalizarse a través de los canales de soporte que brinda WapuPay, incluido ${EMAIL_TOKEN}.`,
          "Los reclamos sobre un pago específico deben presentarse lo antes posible e incluir el identificador de la orden. WapuPay cooperará con el proveedor correspondiente para rastrear el estado del pago y hará esfuerzos razonables para resolver cualquier inconveniente, pero no garantiza resultados específicos.",
        ],
      },
    ],
  },
  en: {
    title: "Terms of Service",
    updated: "Last updated: December 11, 2026",
    back: "← Back to home",
    sections: [
      {
        title: "1. Platform Overview",
        blocks: [
          "The WapuPay platform (the “Platform”) is a technology platform that allows businesses (the “Clients”) to manage and execute international payments to their suppliers and other beneficiaries. The Platform receives payment orders from the Client, either directly or through an integration with the Client’s own systems, validates them, and executes them through third-party payment and currency conversion providers.",
          "The execution and settlement of payments, including any currency conversion they require, are carried out by those third-party providers, in accordance with the Client’s instructions. WapuPay does not hold Client funds in its own name and is not a party to the commercial relationship between the Client and its beneficiaries.",
          "The Platform may include automated features, including features based on artificial intelligence, that assist the Client in using the Platform. These features do not execute, approve, or authorize payments.",
          "By accessing or using the Platform, the Client and each of the persons the Client authorizes to use it (the “Users”) agree to be bound by these Terms of Service (these “Terms”). Where the Client has signed a commercial agreement with WapuPay, that agreement prevails over these Terms in the event of a conflict.",
          { h3: "1.1 P2P operation and release of crypto-assets" },
          "The Platform works as a peer-to-peer (P2P) system. WapuPay does not send the bank transfers of an operation: third parties operating on the Platform (the “Payers”) send them.",
          "WapuPay accepts the transfer receipt sent by the Payer as sufficient proof that the payment was made. The User who initiated the operation is responsible for checking in their bank account whether they received the money.",
          "The Platform automatically releases the crypto-assets to the Payer 15 minutes after the Payer confirms the operation by sending the receipt.",
        ],
      },
      {
        title: "2. Legal Jurisdiction",
        blocks: [
          "WapuPay is developed and maintained by an entity established in the Argentine Republic. The Platform operates in accordance with the laws of Argentina and is not intended to be directed or offered in jurisdictions where its operation would be contrary to local law.",
        ],
      },
      {
        title: "3. User Responsibility and Regulatory Compliance",
        blocks: [
          "The Client is responsible for the accuracy and completeness of the payment orders it submits and of the beneficiary data they contain, including the amount, currency, bank details, and identification. A payment executed with incorrect data may not be reversible or recoverable.",
          "The Client is responsible for managing its Users: to whom access is granted, with what role, and for keeping their credentials and second authentication factors secure. Actions taken with a User’s credentials are attributable to the Client.",
          "The Client represents that it has a legal basis to share its beneficiaries’ personal data with WapuPay and that it has informed them as required by applicable law.",
          "Clients and Users are solely responsible for ensuring that their use of the Platform complies with all laws and regulations applicable in their respective jurisdictions. WapuPay does not provide legal, financial, or tax advice. Clients should obtain their own independent advice before carrying out any operation.",
          "Users acknowledge that they act on their own initiative and that WapuPay does not solicit, promote, or advertise any service in any particular jurisdiction.",
        ],
      },
      {
        title: "4. Restrictions and Prohibited Uses",
        blocks: [
          "The Client agrees not to use the Platform for any unlawful activity, including, among others:",
          {
            list: [
              "money laundering or terrorist financing",
              "payments to persons or entities subject to sanctions, or the evasion of sanctions or embargoes",
              "the use of funds of illicit origin, or of third-party funds without their authorization",
              "fraud or market manipulation",
              "any conduct that violates applicable financial, foreign exchange, or securities regulations",
            ],
          },
          "WapuPay may request information or documentation from the Client and its Users (including identity verification) and may withhold the execution of orders while that review is pending. WapuPay reserves the right to restrict or suspend access for Clients or Users suspected of carrying out prohibited or unlawful activities.",
        ],
      },
      {
        title: "5. Third-Party Services and Content",
        blocks: [
          "The Platform depends on third-party services, including payment and currency conversion providers, identity verification providers, the Client’s own systems, and cloud infrastructure providers. The availability, terms, fees, limits, payment channels, and processing times of those services are defined by each provider and may change without prior notice. WapuPay does not control and is not responsible for the acts or omissions of such third parties.",
          "The Platform may also contain links or references to third-party websites or services. WapuPay does not control and is not responsible for their content, accuracy, or practices. Access to any external service is at the user’s sole risk.",
        ],
      },
      {
        title: "6. No Financial Advice; Role of Providers",
        blocks: [
          "WapuPay does not provide investment, financial, or trading advice. All information presented through the Platform, including exchange rates, estimated fees, and balances, is for operational and informational purposes only.",
          "WapuPay is not a bank or a financial institution, does not accept deposits, and does not provide brokerage or exchange services. The execution of payments, the conversion between currencies, and the holding of balances are carried out by the third-party providers referred to in Section 1.",
        ],
      },
      {
        title: "7. Privacy and Data Processing",
        blocks: [
          "WapuPay processes Users’ personal data in accordance with its Privacy Policy.",
          "With respect to the personal data of beneficiaries submitted by the Client, WapuPay processes it on behalf of the Client and solely to comply with the Client’s instructions and provide the services of the Platform. The Client is responsible for that data and for having informed the beneficiaries.",
        ],
      },
      {
        title: "8. Disclaimer of Warranties",
        blocks: [
          "The Platform and all associated services are provided “as is” and “as available,” without warranties of any kind, express or implied.",
          "WapuPay makes no representations or warranties regarding the availability, reliability, accuracy, or security of the Platform. WapuPay does not guarantee that any particular payment channel, currency, or corridor will remain available, as providers may modify or discontinue them. Processing and settlement times depend on the providers and the receiving banks.",
          "Content produced by automated features may contain errors and must be verified by the Client before relying on it.",
        ],
      },
      {
        title: "9. Limitation of Liability",
        blocks: [
          "To the maximum extent permitted by applicable law, WapuPay, its affiliates, developers, or associated persons shall not be liable for any damages, losses, or costs, whether direct or indirect, arising from the use of or inability to use the Platform, including loss of profits, loss of data, or damage to reputation.",
          "In particular, WapuPay shall not be liable for losses arising from:",
          {
            list: [
              "errors, omissions, or inaccuracies in the orders or data submitted by the Client or its systems",
              "delays, rejections, returns, or failures attributable to the providers, to intermediary or receiving banks, or to the Client’s systems",
              "actions taken with the credentials of the Client’s Users",
              "changes in exchange rates between the creation of an order and its execution",
            ],
          },
        ],
      },
      {
        title: "10. Changes to These Terms",
        blocks: [
          "WapuPay may modify or update these Terms at any time. The updated version will be published on the Platform and will take effect immediately upon publication. Material changes will also be notified to Clients through the Platform or by email. Continued use of the Platform constitutes acceptance of the modified Terms.",
        ],
      },
      {
        title: "11. Governing Law",
        blocks: [
          "These Terms are governed by and construed in accordance with the laws of the Argentine Republic.",
          "Any dispute arising out of or relating to these Terms shall be submitted to the competent courts of the City of Buenos Aires, Argentina.",
        ],
      },
      {
        title: "12. Cross-Border Access and No Offer",
        blocks: [
          "The Platform is made available as a technology platform developed and maintained by an Argentine entity. It is not directed at, or intended for use by, any person or entity in any jurisdiction where its publication, availability, or use would be contrary to applicable law or regulation.",
          "Access to or use of the Platform from outside Argentina does not constitute a solicitation, offer, or invitation to engage in any regulated activity in the user’s jurisdiction. Users who choose to access the Platform from other locations do so on their own initiative and are solely responsible for compliance with local laws.",
          { h3: "12.1 Services to Clients Established or Located in the European Union (EU)" },
          { h4: "1. Scope and Nature of the Service" },
          "The settlement of payments through the Platform may involve crypto-assets managed by third-party providers. WapuPay is not authorized to provide crypto-asset services in the European Union (“EU”) under Regulation (EU) 2023/1114 of the European Parliament and of the Council of 31 May 2023 on markets in crypto-assets (“MiCAR”), nor does it maintain a registered office in any EU Member State.",
          "Accordingly, WapuPay does not offer, promote, or market crypto-asset services in the EU. Services to clients established or located in the EU may only be provided where the service is initiated at the sole initiative of the client, in accordance with Article 61 of MiCAR (the “Reverse Solicitation Exemption”).",
          { h4: "2. User Representation" },
          "By accessing or using WapuPay’s services from the EU, the user expressly represents and confirms that:",
          "a) they initiated contact with WapuPay on their own and sole initiative, without WapuPay or any person acting on its behalf or having close links with it having solicited, promoted, advertised, invited, or offered them any service;",
          "b) they are aware that WapuPay is not authorized in the EU as a Crypto-Asset Service Provider (“CASP”) and that any service provided by WapuPay will be strictly limited to the cases covered by the exemption in Article 61 of MiCAR;",
          "c) they understand that WapuPay may retain written or electronic records demonstrating that access to or provision of the service was initiated on their own and sole initiative, including information such as the date, the communication channel, the IP address, the declared country of residence, and any other relevant compliance data;",
          "d) they acknowledge that WapuPay may only offer, where applicable, crypto-assets or services of the same type as those originally requested on the user’s own initiative, in accordance with the requirements of MiCAR.",
          { h4: "3. Marketing and Distribution Restrictions" },
          "Neither WapuPay, nor its affiliates, nor any person acting on its behalf will solicit, promote, advertise, or distribute marketing materials about its services to persons established or located in the EU.",
          "“Promotion” or “solicitation” means, among other things, any targeted or public communication made in the EU, such as advertisements, social media campaigns, press releases, banners, newsletters, affiliate programs, sponsorships, or equivalent media.",
          { h4: "4. Limitation of Access" },
          "WapuPay may implement geolocation or verification measures to restrict access by users located in the EU who have not initiated contact individually and voluntarily.",
          "WapuPay reserves the right to deny or suspend access to its services whenever there are reasonable doubts about the user’s sole initiative or about compliance with the conditions set out in this section.",
          { h4: "5. Confidentiality of Information" },
          "Any material or information that WapuPay shares with a user located in the EU under the Reverse Solicitation Exemption will be considered strictly confidential and may not be distributed, copied, or shared with third parties without the prior written consent of WapuPay.",
        ],
      },
      {
        title: "13. No Establishment Outside Argentina",
        blocks: [
          "WapuPay does not maintain subsidiaries, branches, or offices outside the Argentine Republic.",
          "Any statement to the contrary by third parties is unauthorized and has no validity.",
        ],
      },
      {
        title: "14. No Personalized Financial Advice",
        blocks: [
          "WapuPay does not provide personalized investment or financial advice.",
          "The operational settings available on the Platform are tools configured according to the Client’s instructions and do not constitute advice. Their use is at the Client’s sole discretion and responsibility.",
        ],
      },
      {
        title: "15. Acknowledgment of Risks",
        blocks: [
          "The Client acknowledges that international payments involve inherent risks, including:",
          {
            list: [
              "changes in exchange rates between the creation of an order and its execution (the exchange rates and fees shown in advance are estimates, and the final amount is the one applied by the provider at the time of execution)",
              "risks associated with third-party providers and with the instruments involved in the settlement of payments",
              "delays, rejections, or returns by providers or receiving banks",
              "the irreversibility of a payment once executed",
              "technological vulnerabilities of the systems involved",
            ],
          },
          "WapuPay assumes no liability for such risks beyond what is set out in these Terms. Clients should only carry out activities that they fully understand and whose consequences they are prepared to bear.",
        ],
      },
      {
        title: "16. User Conduct and Responsibility for Operations",
        blocks: [
          "The Client is solely responsible for each payment order it creates, submits through its own systems, or approves on the Platform.",
          "Payment orders are executed in accordance with the approval and execution settings established for the Client. The Client may request that those settings be changed at any time.",
          "WapuPay is not a counterparty to the underlying transaction between the Client and its beneficiaries and does not act as an intermediary between them. The Client must ensure that each payment complies with the applicable anti-money laundering, tax, and regulatory obligations.",
        ],
      },
      {
        title: "17. Dispute Resolution and Support",
        blocks: [
          `Any inquiry or dispute relating to the Platform must be channeled through the support channels provided by WapuPay, including ${EMAIL_TOKEN}.`,
          "Claims regarding a specific payment must be submitted as soon as possible and include the order identifier. WapuPay will cooperate with the relevant provider to trace the status of the payment and will make reasonable efforts to resolve any issue, but does not guarantee specific results.",
        ],
      },
    ],
  },
};
