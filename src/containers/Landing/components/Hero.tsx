import React, { useEffect, useState } from "react";
import { ArrowRight, BriefcaseBusiness, ChevronLeft, ChevronRight, GitBranch, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const heroImages = [
	{
		src: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1920&q=90",
		title: "Build skills with industry professionals",
		label: "Career mentorship",
	},
	{
		src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1920&q=90",
		title: "Learn by solving real technology challenges",
		label: "Hands-on learning",
	},
	{
		src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1920&q=90",
		title: "Turn knowledge into a strong professional profile",
		label: "Career growth",
	},
	{
		src: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1920&q=90",
		title: "Develop modern Cloud and DevOps skills",
		label: "Technology careers",
	},
	{
		src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=90",
		title: "Strengthen delivery with collaborative DevOps teams",
		label: "CI/CD consulting",
	},
	{
		src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1920&q=90",
		title: "Automate operations and improve business outcomes",
		label: "AI automation",
	},
	{
		src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1920&q=90",
		title: "Build practical solutions for growing businesses",
		label: "Consulting projects",
	},
	{
		src: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1920&q=90",
		title: "Work with teams delivering modern solutions",
		label: "Future-ready technology",
	},
];

export const Hero: React.FC = () => {
	const [activeSlide, setActiveSlide] = useState(0);
	const [isPaused, setIsPaused] = useState(false);

	useEffect(() => {
		if (isPaused) return;
		const timer = window.setInterval(() => {
			setActiveSlide((current) => (current + 1) % heroImages.length);
		}, 4000);
		return () => window.clearInterval(timer);
	}, [isPaused]);

	const showPrevious = () => {
		setActiveSlide((current) => (current - 1 + heroImages.length) % heroImages.length);
	};

	const showNext = () => {
		setActiveSlide((current) => (current + 1) % heroImages.length);
	};

	return (
		<section className="relative overflow-hidden border-b border-blue-100 bg-white py-10 md:py-16">
			<div className="absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-blue-100/70 blur-[120px]" />
			<div className="container relative mx-auto px-4">
				<div className="mx-auto max-w-5xl text-center">
					<h1 className="text-balance text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 md:text-7xl">
						Build your career.
						<br />
						<span className="text-blue-600">Automate what matters.</span>
					</h1>
					<p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
						Exelixi helps professionals build careers in DevOps, Cloud and AI; supports teams with
						CI/CD and DevOps delivery; and helps businesses automate workflows with practical AI solutions.
					</p>

					<div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
						<Link
							to="/join"
							className="group flex items-center justify-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-white hover:text-blue-700"
						>
							<GraduationCap className="h-5 w-5" />
							Explore career programs
							<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
						</Link>
						<Link
							to="/automate-business"
							className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-white hover:text-blue-700"
						>
							<BriefcaseBusiness className="h-5 w-5" />
							Automate your business with AI
						</Link>
						<Link
							to="/devops-ai-support"
							className="flex items-center justify-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600 hover:bg-white hover:text-blue-700"
						>
							<GitBranch className="h-5 w-5" />
							Discuss DevOps / AI support
						</Link>
					</div>

					<div
						className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-blue-100 bg-slate-950 shadow-2xl shadow-blue-100"
						onMouseEnter={() => setIsPaused(true)}
						onMouseLeave={() => setIsPaused(false)}
					>
						<div
							className="flex transition-transform duration-700 ease-in-out"
							style={{ transform: `translateX(-${activeSlide * 100}%)` }}
						>
							{heroImages.map((image, index) => (
								<article key={image.title} className="relative h-[300px] min-w-full md:h-[440px]">
									<img
										src={image.src}
										alt={image.title}
										className="h-full w-full object-cover object-top"
										loading={index === 0 ? "eager" : "lazy"}
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
									<div className="absolute bottom-0 left-0 p-6 text-left md:p-10">
										<p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
											{image.label}
										</p>
										<h2 className="max-w-xl text-2xl font-bold text-white md:text-4xl">
											{image.title}
										</h2>
									</div>
								</article>
							))}
						</div>

						<button
							type="button"
							onClick={showPrevious}
							aria-label="Previous image"
							className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/90 text-slate-900 shadow-lg transition-transform hover:scale-105"
						>
							<ChevronLeft className="h-5 w-5" />
						</button>
						<button
							type="button"
							onClick={showNext}
							aria-label="Next image"
							className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/90 text-slate-900 shadow-lg transition-transform hover:scale-105"
						>
							<ChevronRight className="h-5 w-5" />
						</button>

						<div className="absolute bottom-5 right-6 flex gap-2 md:bottom-8 md:right-10">
							{heroImages.map((image, index) => (
								<button
									type="button"
									key={image.title}
									onClick={() => setActiveSlide(index)}
									aria-label={`Show image ${index + 1}`}
									className={`h-2 rounded-full transition-all ${
										activeSlide === index ? "w-8 bg-white" : "w-2 bg-white/50"
									}`}
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
