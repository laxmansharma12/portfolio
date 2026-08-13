import React from "react";
import styled from "styled-components";
import { getSkillIcon } from "../../utils/skillIcons";

const Document = styled.img`
	display: none;
	width: fit-content;
	height: 70px;
	background-color: #000;
	border-radius: 10px;

	&:hover {
		cursor: pointer;
		opacity: 0.7;
	}
`;

const Card = styled.div`
	width: 100%;
	max-width: 950px;
	margin: 0 auto;
	border-radius: 14px;
	padding: 22px 24px;
	position: relative;
	overflow: hidden;
	display: flex;
	flex-direction: column;
	gap: 14px;
	background-color: ${({ theme }) => theme.card};
	border: 1px solid ${({ theme }) => theme.primary + 26};
	box-shadow: 0px 4px 24px ${({ theme }) => theme.primary + 14};
	transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out,
		border-color 0.3s ease-in-out;
	text-decoration: none;
	color: inherit;

	/* accent rail, revealed on hover */
	&::before {
		content: "";
		position: absolute;
		top: 0;
		left: 0;
		bottom: 0;
		width: 3px;
		background: ${({ theme }) => theme.primary};
		transform: scaleY(0);
		transform-origin: top;
		transition: transform 0.3s ease-in-out;
	}

	/* only the cards that carry a link behave like one */
	&[href] {
		cursor: pointer;
	}

	&:hover {
		transform: translateY(-5px);
		border-color: ${({ theme }) => theme.primary + 60};
		box-shadow: 0px 12px 32px ${({ theme }) => theme.primary + 26};
	}

	&:hover::before {
		transform: scaleY(1);
	}

	&[href]:focus-visible {
		outline: 2px solid ${({ theme }) => theme.primary};
		outline-offset: 3px;
	}

	&:hover ${Document} {
		display: flex;
	}

	@media (max-width: 768px) {
		padding: 16px 16px 18px;
		gap: 10px;
		border-radius: 12px;
	}

	@media (prefers-reduced-motion: reduce) {
		transition: none;
		&:hover {
			transform: none;
		}
	}
`;

const Top = styled.div`
	display: flex;
	width: 100%;
	gap: 14px;
	align-items: flex-start;
`;

const Logo = styled.img`
	width: 52px;
	height: 52px;
	flex: none;
	object-fit: contain;
	padding: 5px;
	background-color: #ffffff;
	border-radius: 10px;
	box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.12);

	@media (max-width: 768px) {
		width: 42px;
		height: 42px;
		padding: 4px;
	}
`;

const Body = styled.div`
	display: flex;
	flex-direction: column;
	gap: 2px;
	width: 100%;
	min-width: 0;
`;

const Role = styled.div`
	font-size: 19px;
	font-weight: 600;
	line-height: 1.3;
	color: ${({ theme }) => theme.text_primary};

	@media (max-width: 768px) {
		font-size: 15px;
	}
`;

const Company = styled.div`
	font-size: 14px;
	font-weight: 500;
	color: ${({ theme }) => theme.primary};

	@media (max-width: 768px) {
		font-size: 12px;
	}
`;

// shown only on cards that link out, so the card reads as clickable
const VisitHint = styled.span`
	flex: none;
	align-self: flex-start;
	margin-top: 4px;
	font-size: 16px;
	line-height: 1;
	opacity: 0.5;
	color: ${({ theme }) => theme.text_secondary};
	transition: all 0.3s ease-in-out;

	${Card}:hover & {
		opacity: 1;
		color: ${({ theme }) => theme.primary};
		transform: translate(2px, -2px);
	}

	@media (max-width: 768px) {
		font-size: 14px;
	}
`;

const Duration = styled.div`
	font-size: 12px;
	font-weight: 400;
	letter-spacing: 0.03em;
	margin-top: 3px;
	color: ${({ theme }) => theme.text_secondary + 80};

	@media (max-width: 768px) {
		font-size: 10px;
	}
`;

const Description = styled.div`
	width: 100%;
	font-size: 15px;
	font-weight: 400;
	line-height: 1.65;
	margin-bottom: 4px;
	color: ${({ theme }) => theme.text_secondary};

	@media (max-width: 768px) {
		font-size: 13px;
		line-height: 1.6;
	}
`;

const BulletList = styled.ul`
	margin: 0;
	padding: 0;
	list-style: none;
	display: flex;
	flex-direction: column;
	gap: 9px;

	@media (max-width: 768px) {
		gap: 8px;
	}
`;

const Bullet = styled.li`
	position: relative;
	padding-left: 18px;

	&::before {
		content: "";
		position: absolute;
		left: 2px;
		top: 0.62em;
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background-color: ${({ theme }) => theme.primary};
	}

	@media (max-width: 768px) {
		padding-left: 15px;

		&::before {
			left: 1px;
			width: 4px;
			height: 4px;
		}
	}
`;

const BulletLead = styled.b`
	font-weight: 600;
	color: ${({ theme }) => theme.text_primary};
`;

const Skills = styled.div`
	width: 100%;
	display: flex;
	flex-direction: column;
	gap: 8px;
	margin-top: 10px;
`;

const SkillsLabel = styled.b`
	font-size: 14px;
	font-weight: 600;
	color: ${({ theme }) => theme.text_secondary};

	@media only screen and (max-width: 768px) {
		font-size: 12px;
	}
`;

const ItemWrapper = styled.div`
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
`;

const Skill = styled.div`
	display: flex;
	align-items: center;
	gap: 6px;
	font-size: 14px;
	font-weight: 400;
	color: ${({ theme }) => theme.text_primary + 99};
	border: 1px solid ${({ theme }) => theme.primary + 40};
	border-radius: 8px;
	padding: 4px 10px 4px 5px;
	transition: all 0.2s ease-in-out;

	&:hover {
		border-color: ${({ theme }) => theme.primary};
	}

	@media only screen and (max-width: 768px) {
		font-size: 12px;
		gap: 5px;
		padding: 3px 8px 3px 4px;
	}
`;

// white plate keeps dark marks (Express, Wails) legible on the dark theme,
// matching how the company Logo above is already treated
const SkillIcon = styled.img`
	width: 20px;
	height: 20px;
	padding: 2px;
	object-fit: contain;
	border-radius: 5px;
	background-color: #ffffff;

	@media only screen and (max-width: 768px) {
		width: 17px;
		height: 17px;
	}
`;

// fallback marker for any skill that has no icon registered
const Dot = styled.span`
	width: 5px;
	height: 5px;
	margin: 0 7px 0 4px;
	border-radius: 50%;
	background-color: ${({ theme }) => theme.primary};
`;

// some bullets open with a short "Category:" lead — pull it out so it can be
// emphasised. A colon further in is ordinary punctuation, so leave it alone.
const splitLead = (point) => {
	const idx = point.indexOf(":");
	if (idx > 0 && idx <= 45 && !point.slice(0, idx).includes(".")) {
		return { lead: point.slice(0, idx + 1), rest: point.slice(idx + 1).trim() };
	}
	return { lead: null, rest: point };
};

const ExperienceCard = ({ experience }) => {
	const linkProps = experience.link
		? {
				as: "a",
				href: experience.link,
				target: "_blank",
				rel: "noopener noreferrer",
		  }
		: {};

	return (
		<Card {...linkProps}>
			<Top>
				<Logo src={experience.img} />
				<Body>
					<Role>{experience.role}</Role>
					<Company>{experience.company}</Company>
					<Duration>{experience.date}</Duration>
				</Body>
				{experience.link && <VisitHint aria-hidden="true">↗</VisitHint>}
			</Top>
			<Description>
				{Array.isArray(experience.desc) ? (
					<BulletList>
						{experience.desc.map((point) => {
							const { lead, rest } = splitLead(point);
							return (
								<Bullet key={point}>
									{lead && <BulletLead>{lead} </BulletLead>}
									{rest}
								</Bullet>
							);
						})}
					</BulletList>
				) : (
					experience.desc
				)}
				{experience?.skills && (
					<>
						<Skills>
							<SkillsLabel>Skills</SkillsLabel>
							<ItemWrapper>
								{experience.skills.map((skill) => {
									const icon = getSkillIcon(skill);
									return (
										<Skill key={skill}>
											{icon ? (
												<SkillIcon src={icon} alt="" loading="lazy" />
											) : (
												<Dot />
											)}
											{skill}
										</Skill>
									);
								})}
							</ItemWrapper>
						</Skills>
					</>
				)}
			</Description>
			{experience.doc && (
				<a href={experience.doc} target="new">
					<Document src={experience.doc} />
				</a>
			)}
		</Card>
	);
};

export default ExperienceCard;
