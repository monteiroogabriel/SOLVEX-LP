import type { Locale } from "@/lib/locale";

type Section = { title: string; paragraphs: string[] };
type LegalDocument = { notice: string; sections: Section[] };
type LegalSlug = "aviso-legal" | "privacidad" | "cookies";

// Drafts: replace the missing controller and processing details after confirmation.
export const legalDocuments: Record<
  Locale,
  Record<LegalSlug, LegalDocument>
> = {
  es: {
    "aviso-legal": {
      notice:
        "Borrador pendiente de completar y revisar: faltan los datos identificativos del titular.",
      sections: [
        {
          title: "Titular y contacto",
          paragraphs: [
            "Solvex es una marca utilizada por personas físicas; no existe actualmente una sociedad constituida. El nombre completo, NIF o NIE y domicilio de la persona responsable del sitio están pendientes de confirmación.",
            "Contacto: support.solvexlabs@gmail.com.",
          ],
        },
        {
          title: "Objeto y uso del sitio",
          paragraphs: [
            "Este sitio presenta los servicios y proyectos de Solvex y ofrece medios para solicitar información. El usuario se compromete a utilizarlo de forma lícita y a no perjudicar su funcionamiento ni los derechos de terceros.",
          ],
        },
        {
          title: "Propiedad intelectual",
          paragraphs: [
            "Los contenidos y elementos del sitio están protegidos por los derechos que correspondan a sus titulares. Su reproducción o uso requiere la autorización pertinente, salvo en los casos permitidos por la ley.",
          ],
        },
        {
          title: "Enlaces y responsabilidad",
          paragraphs: [
            "El sitio puede enlazar a servicios o proyectos de terceros, que se rigen por sus propias condiciones y políticas. Solvex no controla sus contenidos. Se procurará mantener el sitio actualizado y operativo, sin perjuicio de las responsabilidades que establezca la ley.",
          ],
        },
        {
          title: "Normativa aplicable",
          paragraphs: [
            "Este aviso se interpreta conforme a la normativa aplicable, incluida la española y la de la Unión Europea, sin limitar los derechos imperativos que puedan corresponder al usuario.",
          ],
        },
      ],
    },
    privacidad: {
      notice:
        "Borrador pendiente de revisión: deben confirmarse el responsable, los proveedores y las transferencias antes de su publicación definitiva.",
      sections: [
        {
          title: "Responsable y contacto",
          paragraphs: [
            "El responsable del tratamiento asociado a la marca Solvex y sus datos identificativos y domicilio están pendientes de confirmación. Para consultas sobre privacidad y ejercicio de derechos: support.solvexlabs@gmail.com.",
          ],
        },
        {
          title: "Datos y finalidad",
          paragraphs: [
            "Si contactas por correo o WhatsApp, se tratarán los datos y el contenido que facilites para atender tu consulta y, en su caso, gestionar actuaciones previas a una posible relación contractual. Los servicios externos que elijas tienen sus propias políticas de privacidad.",
            "El formulario del sitio solicita nombre, empresa, correo, teléfono, servicio y mensaje. Su disponibilidad depende de la configuración y aprobación de la política de privacidad. Facilitar los datos necesarios permite responder a la consulta; sin ellos puede no ser posible atenderla.",
          ],
        },
        {
          title: "Base jurídica",
          paragraphs: [
            "La atención de solicitudes relacionadas con servicios se basa, según el caso, en la aplicación de medidas precontractuales solicitadas por la persona interesada o en el interés legítimo de responder a otras consultas. Las obligaciones legales que resulten aplicables tienen su propia base jurídica.",
          ],
        },
        {
          title: "Destinatarios, transferencias y conservación",
          paragraphs: [
            "El sitio está alojado actualmente en Vercel. Los proveedores de alojamiento, correo y soporte técnico pueden tratar datos para prestar sus servicios. El formulario está preparado para utilizar Resend si se activa. Deben confirmarse los proveedores efectivamente utilizados, los países de tratamiento y, cuando proceda, las garantías de transferencias internacionales.",
            "Las consultas se conservarán durante un máximo de 12 meses después de la respuesta y después se eliminarán, salvo que sea necesario conservar determinados datos durante más tiempo para cumplir una obligación legal o atender posibles responsabilidades.",
          ],
        },
        {
          title: "Tus derechos",
          paragraphs: [
            "Puedes solicitar acceso, rectificación o supresión de tus datos, así como la limitación u oposición al tratamiento y la portabilidad cuando proceda, escribiendo a support.solvexlabs@gmail.com. Si un tratamiento se basa en el consentimiento, puedes retirarlo en cualquier momento sin afectar a la licitud previa.",
            "También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (www.aepd.es) o la autoridad de control que corresponda.",
          ],
        },
      ],
    },
    cookies: {
      notice:
        "Borrador basado en el código del sitio; es necesario comprobar también la configuración real del alojamiento y de los servicios externos.",
      sections: [
        {
          title: "Qué son",
          paragraphs: [
            "Las cookies son pequeños archivos que un sitio puede guardar en tu navegador para recordar información. Otras tecnologías pueden cumplir funciones similares.",
          ],
        },
        {
          title: "Cookie de idioma",
          paragraphs: [
            "Al cambiar de idioma, el sitio guarda la cookie propia solvex-language para recordar tu elección. Su duración es de hasta un año; se aplica a todo el sitio, utiliza SameSite=Lax y, si navegas mediante HTTPS, el atributo Secure. Esta preferencia facilita la navegación en el idioma elegido.",
          ],
        },
        {
          title: "Otras cookies y servicios",
          paragraphs: [
            "En el código revisado no se han identificado herramientas de analítica o publicidad que instalen cookies. Esto no sustituye una comprobación del sitio publicado, su alojamiento y cualquier integración externa. Si se incorporan cookies no exentas, se informará de sus proveedores, finalidad y duración y se solicitará el consentimiento antes de utilizarlas.",
          ],
        },
        {
          title: "Cómo gestionarlas",
          paragraphs: [
            "Puedes consultar, bloquear o eliminar cookies desde los ajustes de tu navegador. Si eliminas la cookie de idioma, tendrás que volver a elegirlo. Los enlaces a sitios externos, como WhatsApp, están sujetos a las políticas de sus respectivos proveedores.",
          ],
        },
      ],
    },
  },
  pt: {
    "aviso-legal": {
      notice:
        "Rascunho pendente de revisão e preenchimento dos dados do titular.",
      sections: [
        {
          title: "Titular e contato",
          paragraphs: [
            "Solvex é uma marca utilizada por pessoas físicas; atualmente não há uma empresa constituída. O nome completo, NIF ou NIE e endereço da pessoa responsável pelo site ainda precisam ser confirmados.",
            "Contato: support.solvexlabs@gmail.com.",
          ],
        },
        {
          title: "Finalidade e uso",
          paragraphs: [
            "Este site apresenta os serviços e projetos da Solvex e oferece meios para solicitar informações. O visitante deve utilizá-lo de forma legal, sem prejudicar seu funcionamento ou os direitos de terceiros.",
          ],
        },
        {
          title: "Propriedade intelectual",
          paragraphs: [
            "Os conteúdos e elementos do site estão protegidos pelos direitos de seus respectivos titulares. Sua reprodução ou uso depende da autorização adequada, salvo quando permitido por lei.",
          ],
        },
        {
          title: "Links e responsabilidade",
          paragraphs: [
            "O site pode conter links para serviços ou projetos de terceiros, sujeitos às próprias condições e políticas. A Solvex não controla esses conteúdos. Procuramos manter o site atualizado e disponível, sem prejuízo das responsabilidades previstas em lei.",
          ],
        },
        {
          title: "Legislação aplicável",
          paragraphs: [
            "Este aviso é interpretado conforme a legislação aplicável, incluindo as normas espanholas e da União Europeia, sem limitar os direitos obrigatórios do visitante.",
          ],
        },
      ],
    },
    privacidad: {
      notice:
        "Rascunho pendente de revisão: é necessário confirmar o responsável, os fornecedores e as transferências antes da publicação definitiva.",
      sections: [
        {
          title: "Responsável e contato",
          paragraphs: [
            "O responsável pelo tratamento associado à marca Solvex, seus dados de identificação e endereço ainda precisam ser confirmados. Para dúvidas sobre privacidade e exercício de direitos: support.solvexlabs@gmail.com.",
          ],
        },
        {
          title: "Dados e finalidade",
          paragraphs: [
            "Se você entrar em contato por e-mail ou WhatsApp, os dados e o conteúdo enviados serão tratados para responder à sua solicitação e, quando necessário, realizar etapas anteriores a uma possível relação contratual. Os serviços externos escolhidos têm políticas de privacidade próprias.",
            "O formulário solicita nome, empresa, e-mail, telefone, serviço e mensagem. Sua disponibilidade depende da configuração e aprovação da política de privacidade. Os dados necessários permitem responder à solicitação; sem eles, talvez não seja possível atendê-la.",
          ],
        },
        {
          title: "Base legal",
          paragraphs: [
            "O atendimento de solicitações sobre serviços se baseia, conforme o caso, em medidas pré-contratuais solicitadas pela pessoa interessada ou no interesse legítimo de responder a outras consultas. Obrigações legais aplicáveis têm sua própria base legal.",
          ],
        },
        {
          title: "Destinatários, transferências e conservação",
          paragraphs: [
            "O site está hospedado atualmente na Vercel. Fornecedores de hospedagem, e-mail e suporte técnico podem tratar dados para prestar seus serviços. O formulário está preparado para usar o Resend, caso seja ativado. É necessário confirmar os fornecedores efetivamente utilizados, os países de tratamento e, quando aplicável, as garantias para transferências internacionais.",
            "As solicitações serão guardadas por até 12 meses após a resposta e depois serão excluídas, salvo quando for necessário conservar determinados dados por mais tempo para cumprir obrigações legais ou atender a possíveis responsabilidades.",
          ],
        },
        {
          title: "Seus direitos",
          paragraphs: [
            "Você pode solicitar acesso, correção ou exclusão dos seus dados, bem como limitação, oposição ao tratamento e portabilidade, quando aplicáveis, escrevendo para support.solvexlabs@gmail.com. Quando o tratamento se basear no consentimento, você poderá retirá-lo a qualquer momento, sem afetar a legalidade do tratamento anterior.",
            "Você também pode apresentar uma reclamação à Agência Espanhola de Proteção de Dados (www.aepd.es) ou à autoridade competente.",
          ],
        },
      ],
    },
    cookies: {
      notice:
        "Rascunho baseado no código do site; também é necessário verificar a configuração real da hospedagem e dos serviços externos.",
      sections: [
        {
          title: "O que são",
          paragraphs: [
            "Cookies são pequenos arquivos que um site pode guardar no navegador para lembrar informações. Outras tecnologias podem ter funções semelhantes.",
          ],
        },
        {
          title: "Cookie de idioma",
          paragraphs: [
            "Ao mudar de idioma, o site grava o cookie próprio solvex-language para lembrar sua escolha. Ele dura até um ano, vale para todo o site, usa SameSite=Lax e, em HTTPS, o atributo Secure. Essa preferência facilita a navegação no idioma escolhido.",
          ],
        },
        {
          title: "Outros cookies e serviços",
          paragraphs: [
            "No código analisado não foram identificadas ferramentas de análise ou publicidade que instalem cookies. Isso não substitui uma verificação do site publicado, da hospedagem e de integrações externas. Se cookies que exigem consentimento forem adicionados, seus fornecedores, finalidades e duração serão informados e o consentimento será solicitado antes do uso.",
          ],
        },
        {
          title: "Como gerenciar",
          paragraphs: [
            "Você pode consultar, bloquear ou excluir cookies nas configurações do navegador. Ao excluir o cookie de idioma, será necessário escolhê-lo novamente. Links para sites externos, como o WhatsApp, seguem as políticas dos respectivos fornecedores.",
          ],
        },
      ],
    },
  },
  en: {
    "aviso-legal": {
      notice:
        "Draft pending review and completion of the site owner's identification details.",
      sections: [
        {
          title: "Owner and contact",
          paragraphs: [
            "Solvex is a brand used by individuals; there is currently no incorporated company. The full name, tax identification number and address of the person responsible for the website are awaiting confirmation.",
            "Contact: support.solvexlabs@gmail.com.",
          ],
        },
        {
          title: "Purpose and use",
          paragraphs: [
            "This website presents Solvex services and projects and offers ways to request information. Visitors must use it lawfully and must not harm its operation or the rights of others.",
          ],
        },
        {
          title: "Intellectual property",
          paragraphs: [
            "The website's content and elements are protected by their respective owners' rights. Reproduction or use requires appropriate permission except where permitted by law.",
          ],
        },
        {
          title: "Links and liability",
          paragraphs: [
            "The site may link to third-party services or projects governed by their own terms and policies. Solvex does not control their content. We seek to keep the site current and available, without prejudice to liabilities established by law.",
          ],
        },
        {
          title: "Applicable law",
          paragraphs: [
            "This notice is interpreted under applicable law, including Spanish and European Union law, without limiting any mandatory rights available to visitors.",
          ],
        },
      ],
    },
    privacidad: {
      notice:
        "Draft pending review: the controller, providers and transfers must be confirmed before final publication.",
      sections: [
        {
          title: "Controller and contact",
          paragraphs: [
            "The controller associated with the Solvex brand, their identification details and address are awaiting confirmation. For privacy enquiries and rights requests: support.solvexlabs@gmail.com.",
          ],
        },
        {
          title: "Data and purposes",
          paragraphs: [
            "If you contact us by email or WhatsApp, the information and content you provide will be processed to respond to your enquiry and, where relevant, take steps before a possible contract. External services you choose have their own privacy policies.",
            "The website form asks for your name, company, email, phone number, service and message. Its availability depends on configuration and approval of the privacy policy. The necessary information allows us to respond; without it we may be unable to handle your enquiry.",
          ],
        },
        {
          title: "Legal basis",
          paragraphs: [
            "Depending on the circumstances, service enquiries are processed to take pre-contractual steps requested by the individual or on the basis of the legitimate interest in responding to other enquiries. Applicable legal obligations have their own legal basis.",
          ],
        },
        {
          title: "Recipients, transfers and retention",
          paragraphs: [
            "The website is currently hosted by Vercel. Hosting, email and technical support providers may process data to provide their services. The form is configured to use Resend if enabled. The providers actually used, processing locations and, where relevant, safeguards for international transfers must be confirmed.",
            "Enquiries will be kept for up to 12 months after a response and then deleted, unless particular data must be retained for longer to comply with a legal obligation or address potential liabilities.",
          ],
        },
        {
          title: "Your rights",
          paragraphs: [
            "You may request access to, correction or deletion of your data, and restriction, objection or portability where applicable, by writing to support.solvexlabs@gmail.com. Where processing relies on consent, you may withdraw it at any time without affecting the lawfulness of earlier processing.",
            "You may also complain to the Spanish Data Protection Agency (www.aepd.es) or the relevant supervisory authority.",
          ],
        },
      ],
    },
    cookies: {
      notice:
        "Draft based on the website code; the actual hosting configuration and external services must also be checked.",
      sections: [
        {
          title: "What cookies are",
          paragraphs: [
            "Cookies are small files a website can store in your browser to remember information. Other technologies can perform similar functions.",
          ],
        },
        {
          title: "Language cookie",
          paragraphs: [
            "When you change language, the site sets its own solvex-language cookie to remember your choice. It lasts up to one year, applies across the site, uses SameSite=Lax and, over HTTPS, the Secure attribute. This preference helps you browse in your chosen language.",
          ],
        },
        {
          title: "Other cookies and services",
          paragraphs: [
            "No analytics or advertising tools that set cookies were identified in the code reviewed. This does not replace checking the live website, its hosting and external integrations. If non-exempt cookies are introduced, their providers, purposes and duration will be disclosed and consent requested before use.",
          ],
        },
        {
          title: "Managing cookies",
          paragraphs: [
            "You can inspect, block or delete cookies in your browser settings. If you delete the language cookie, you will need to choose your language again. Links to external sites such as WhatsApp are subject to those providers' policies.",
          ],
        },
      ],
    },
  },
};
