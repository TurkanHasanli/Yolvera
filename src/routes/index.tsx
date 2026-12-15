import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  Compass,
  FileText,
  Globe2,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  MessagesSquare,
  School,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Logo } from "@/components/landing/Logo";
import { SiteHeader } from "@/components/landing/SiteHeader";
import { WaitlistForm } from "@/components/landing/WaitlistForm";
import { Button } from "@/components/ui/button";
import { whatsappDisplay, whatsappUrl } from "@/lib/contact";

const title = "Yolvera — xaricdə təhsilə gedən yol";
const description =
  "Xaricdəki universitet, ixtisas və təqaüd imkanları bir yerdə. Profilinizə uyğun seçim, imtahan hazırlığı, sənədlərdə süni intellekt köməyi və qəbula qədər bələdçilik.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features: { icon: LucideIcon; title: string; text: string; tone: string }[] = [
  {
    icon: Globe2,
    title: "Bütün imkanlar bir yerdə",
    text: "Xaricdəki universitetlər, ixtisaslar və təqaüd proqramları tək bir axtarışda. Onlarla sayt arasında itməyə ehtiyac qalmır.",
    tone: "bg-sky",
  },
  {
    icon: BookOpenCheck,
    title: "IELTS, TOEFL və GMAT hazırlığı",
    text: "İmtahan hazırlığı illik üzvlüyə daxildir. Ayrıca kurs haqqı ödəmədən, üzv olaraq hazırlaşırsınız.",
    tone: "bg-sun-soft",
  },
  {
    icon: Compass,
    title: "Sizə uyğun seçim",
    text: "Orta bal, dil biliyi, könüllülük və təcrübə proqramları, sertifikatlar. Profilinizə görə dünyadakı uyğun universitet, təhsil pilləsi və ixtisas təklif olunur.",
    tone: "bg-sage",
  },
  {
    icon: Sparkles,
    title: "Sənədlərdə süni intellekt köməyi",
    text: "CV, motivasiya məktubu, portfolio və müraciət üçün tələb olunan digər sənədləri süni intellektlə birlikdə hazırlayırsınız.",
    tone: "bg-sun-soft",
  },
  {
    icon: MessagesSquare,
    title: "Orada oxuyanların rəyləri",
    text: "Seçdiyiniz universitetdə həmin və ya başqa ixtisasda oxuyan tələbələrin yazdığı şərhləri oxuyursunuz.",
    tone: "bg-sage",
  },
  {
    icon: HeartHandshake,
    title: "Qəbula qədər şəxsi bələdçi",
    text: "Həmin ixtisasda oxuyan təcrübəli tələbə, universitetə qəbul olub təqaüd qazanana qədər sizə şəxsən yol göstərir.",
    tone: "bg-sky",
  },
];

const steps = [
  {
    title: "Profilinizi qurun",
    text: "Akademik vəziyyətinizi, dil səviyyənizi və iştirak etdiyiniz proqramları qeyd edin.",
  },
  {
    title: "Uyğun seçimləri görün",
    text: "Sizə uyğun universitet, ixtisas və təqaüdlər siyahı şəklində qarşınıza çıxır.",
  },
  {
    title: "Hazırlaşın",
    text: "İmtahanlara hazırlaşın, sənədlərinizi süni intellektin köməyi ilə tərtib edin.",
  },
  {
    title: "Bələdçi ilə müraciət edin",
    text: "Orada oxuyan tələbə qəbul və təqaüd mərhələsinə qədər yanınızda olur.",
  },
];

const audiences: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: School,
    title: "Şagirdlər",
    text: "Hansı ölkə, hansı ixtisas? Erkən başlayın və hədəfinizi aydın görün.",
  },
  {
    icon: GraduationCap,
    title: "Tələbələr",
    text: "Abituriyent və ya magistrant olun, növbəti pillə üçün uyğun proqramı və təqaüdü tapın.",
  },
  {
    icon: Users,
    title: "Valideynlər",
    text: "Övladınızın seçimlərini, tələbləri və prosesin hansı mərhələdə olduğunu aydın görün.",
  },
  {
    icon: FileText,
    title: "Universitetlər",
    text: "Proqramlarınızı və təqaüd imkanlarınızı onlara uyğun namizədlərə çatdırın.",
  },
];

const membership = [
  "Universitet, ixtisas və təqaüd axtarışı",
  "IELTS, TOEFL və GMAT hazırlığı",
  "Profilə görə uyğunluq seçimi",
  "Sənədlərdə süni intellekt köməyi",
  "Tələbə rəyləri",
  "Şəxsi bələdçi",
];

const sampleMatches = [
  { program: "Kompüter elmləri", meta: "Bakalavr · Almaniya", score: 94, grant: true },
  { program: "Data analitikası", meta: "Magistr · Niderland", score: 88, grant: true },
  { program: "Biznes idarəçiliyi", meta: "Bakalavr · Polşa", score: 81, grant: false },
];

function Index() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />

      <main id="top">
        {/* Hero */}
        <section className="relative isolate">
          <div
            aria-hidden="true"
            className="absolute -top-24 right-[-10%] -z-10 size-[34rem] rounded-full bg-sun-soft blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute top-40 left-[-12%] -z-10 size-[26rem] rounded-full bg-sky blur-3xl"
          />
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-24 lg:pb-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-sun" />
                Xaricdə təhsil platforması
              </p>
              <h1 className="mt-6 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
                Xaricdə təhsilə gedən yol{" "}
                <span className="relative whitespace-nowrap">
                  bir yerdən
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 -z-10 h-3 rounded-full bg-sun/50"
                  />
                </span>{" "}
                başlayır.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                Yolvera universitet, ixtisas və təqaüd imkanlarını bir yerə toplayır, profilinizə
                uyğun olanı tapır və qəbul olana qədər sizə yol göstərir.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 rounded-full px-7 text-base">
                  <Link to="/auth" search={{ mode: "signup" }}>
                    Qeydiyyatdan keç <ArrowRight />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full px-7 text-base"
                >
                  <a href="#qosul">Gözləmə siyahısı</a>
                </Button>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {["Universitetlər", "Təqaüdlər", "IELTS · TOEFL · GMAT", "Şəxsi bələdçi"].map(
                  (item) => (
                    <li key={item} className="inline-flex items-center gap-1.5">
                      <Check className="size-4 text-sun" />
                      {item}
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Product preview (illustrative) */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-lift sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                      Sizə uyğun seçimlər
                    </p>
                    <p className="mt-1 font-display text-xl font-semibold">Profil: abituriyent</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                    Nümunə
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
                  {["Orta bal 4.7", "IELTS 7.0", "Könüllülük", "2 sertifikat"].map((chip) => (
                    <span key={chip} className="rounded-full bg-sky px-3 py-1">
                      {chip}
                    </span>
                  ))}
                </div>
                <ul className="mt-6 space-y-3">
                  {sampleMatches.map((match) => (
                    <li key={match.program} className="rounded-2xl border border-border p-4">
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-semibold">{match.program}</p>
                          <p className="truncate text-sm text-muted-foreground">{match.meta}</p>
                        </div>
                        <p className="shrink-0 font-display text-2xl font-semibold">
                          {match.score}%
                        </p>
                      </div>
                      <div className="mt-3 h-1.5 rounded-full bg-secondary">
                        <div
                          className="h-full rounded-full bg-sun"
                          style={{ width: `${match.score}%` }}
                        />
                      </div>
                      {match.grant && (
                        <p className="mt-3 inline-flex rounded-full bg-sage px-2.5 py-0.5 text-xs font-medium">
                          Təqaüd imkanı var
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="absolute -bottom-6 -left-4 hidden max-w-56 rounded-2xl bg-primary p-4 text-primary-foreground shadow-lift sm:block">
                <p className="flex items-center gap-2 text-xs font-medium opacity-80">
                  <Sparkles className="size-3.5 text-sun" /> Süni intellekt köməkçisi
                </p>
                <p className="mt-1.5 text-sm leading-snug">
                  Motivasiya məktubunuzun ilk variantı hazırdır.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="imkanlar"
          className="scroll-mt-20 border-t border-border bg-card py-20 lg:py-28"
        >
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sun">İmkanlar</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                Axtarışdan qəbula qədər hər şey bir platformada
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <article
                  key={feature.title}
                  className="group rounded-3xl border border-border bg-background p-7 transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className={`grid size-12 place-items-center rounded-2xl ${feature.tone}`}>
                      <feature.icon className="size-6" />
                    </span>
                    <span className="font-display text-sm text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{feature.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted-foreground">{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="nece-isleyir" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sun">Necə işləyir</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                Dörd addımda hədəfinizə doğru
              </h2>
            </div>
            <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.title} className="relative border-t-2 border-foreground/15 pt-6">
                  <span className="absolute -top-0.5 left-0 h-0.5 w-12 bg-sun" />
                  <p className="font-display text-4xl font-semibold text-sun">{index + 1}</p>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Audiences */}
        <section id="kimler-ucun" className="scroll-mt-20 bg-secondary py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-sun">Kimlər üçün</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                Təhsil yolunda olan hər kəs üçün
              </h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {audiences.map((audience) => (
                <article key={audience.title} className="rounded-3xl bg-card p-7">
                  <audience.icon className="size-7 text-primary" />
                  <h3 className="mt-5 text-xl font-semibold">{audience.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{audience.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Membership */}
        <section id="uzvluk" className="scroll-mt-20 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="grid gap-10 rounded-[2rem] bg-dawn p-8 text-primary-foreground sm:p-12 lg:grid-cols-2 lg:gap-16 lg:p-16">
              <div>
                <p className="text-sm font-semibold text-sun-soft">Üzvlük</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                  Bir illik üzvlük, hər şey daxil
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed opacity-85">
                  Ayrı-ayrı kurslara və məsləhətçilərə pul ödəmək əvəzinə platformaya illik üzv
                  olursunuz. İmtahan hazırlığı da bu üzvlüyə daxildir.
                </p>
                <Button
                  asChild
                  size="lg"
                  variant="secondary"
                  className="mt-8 h-12 rounded-full px-7 text-base"
                >
                  <Link to="/auth" search={{ mode: "signup" }}>
                    Hesab yarat <ArrowRight />
                  </Link>
                </Button>
              </div>
              <ul className="grid content-center gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {membership.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-2xl bg-primary-foreground/10 p-4 backdrop-blur-sm"
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sun text-sun-foreground">
                      <Check className="size-3.5" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Waitlist and contact */}
        <section id="qosul" className="scroll-mt-20 border-t border-border bg-card py-20 lg:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-sun">Gözləmə siyahısı</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
                Açılışdan ilk siz xəbər tutun
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
                E-poçtunuzu yazın, platforma açılanda sizə xəbər verək.
              </p>
              <div className="mt-8 max-w-xl">
                <WaitlistForm />
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-background p-8">
              <MessageCircle className="size-7 text-primary" />
              <h3 className="mt-5 font-display text-2xl font-semibold">Sualınız var?</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Bizə birbaşa WhatsApp-da yazın.
              </p>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="mt-6 h-12 rounded-full px-6 text-base"
              >
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp: {whatsappDisplay}
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Yolvera. Xaricdə təhsilə gedən yol.
          </p>
        </div>
      </footer>
    </div>
  );
}
