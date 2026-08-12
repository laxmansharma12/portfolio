import React from "react";
import styled from "styled-components";

const Span = styled.span`
	overflow: hidden;
	display: -webkit-box;
	max-width: 100%;
	-webkit-line-clamp: 4;
	-webkit-box-orient: vertical;
	text-overflow: ellipsis;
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
	gap: 16px;
	background-color: ${({ theme }) => theme.card};
	border: 1px solid ${({ theme }) => theme.primary + 26};
	box-shadow: 0px 4px 24px ${({ theme }) => theme.primary + 14};
	transition: transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out,
		border-color 0.3s ease-in-out;

	/* the experience card draws a rail down its left edge; this one
	   sweeps a line across the top, so the two read as different things */
	&::before {
		content: "";
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		background: linear-gradient(
			90deg,
			${({ theme }) => theme.primary},
			transparent
		);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.45s ease-in-out;
	}

	&:hover {
		transform: translateY(-5px);
		border-color: ${({ theme }) => theme.primary + 60};
		box-shadow: 0px 12px 32px ${({ theme }) => theme.primary + 26};
	}

	&:hover::before {
		transform: scaleX(1);
	}

	&:hover ${Span} {
		overflow: visible;
		-webkit-line-clamp: unset;
	}

	@media only screen and (max-width: 768px) {
		padding: 16px 16px 18px;
		gap: 12px;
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
	width: 100%;
	display: flex;
	gap: 14px;
	align-items: center;

	@media only screen and (max-width: 540px) {
		flex-wrap: wrap;
		gap: 12px;
	}
`;

const Image = styled.img`
	width: 54px;
	height: 54px;
	flex: none;
	object-fit: contain;
	padding: 5px;
	background-color: #ffffff;
	border-radius: 50%;
	box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.12);

	@media only screen and (max-width: 768px) {
		width: 44px;
		height: 44px;
		padding: 4px;
	}
`;

const Body = styled.div`
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
	gap: 5px;
`;

const Name = styled.div`
	font-size: 18px;
	font-weight: 600;
	line-height: 1.3;
	color: ${({ theme }) => theme.text_primary};
	@media only screen and (max-width: 768px) {
		font-size: 15px;
	}
`;

const Meta = styled.div`
	display: flex;
	align-items: center;
	flex-wrap: wrap;
	gap: 8px;
`;

const DegreeChip = styled.span`
	font-size: 12px;
	font-weight: 500;
	color: ${({ theme }) => theme.text_secondary};
	border: 1px solid ${({ theme }) => theme.primary + 33};
	border-radius: 6px;
	padding: 3px 9px;

	@media only screen and (max-width: 768px) {
		font-size: 11px;
	}
`;

const Year = styled.span`
	font-size: 12px;
	font-weight: 500;
	letter-spacing: 0.04em;
	color: ${({ theme }) => theme.text_secondary + 80};
`;

/* grades are the one thing only an education card has — so they lead */
const GradeBadge = styled.div`
	flex: none;
	min-width: 92px;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 1px;
	padding: 10px 14px;
	border-radius: 12px;
	background-color: ${({ theme }) => theme.primary + "14"};
	border: 1px solid ${({ theme }) => theme.primary + 33};

	@media only screen and (max-width: 768px) {
		min-width: 78px;
		padding: 8px 12px;
	}
`;

const GradeValue = styled.div`
	font-size: 22px;
	font-weight: 700;
	line-height: 1.1;
	color: ${({ theme }) => theme.primary};

	@media only screen and (max-width: 768px) {
		font-size: 18px;
	}
`;

const GradeUnit = styled.div`
	font-size: 10px;
	font-weight: 500;
	letter-spacing: 0.1em;
	text-transform: uppercase;
	color: ${({ theme }) => theme.text_secondary};
`;

const Divider = styled.div`
	height: 1px;
	width: 100%;
	background-color: ${({ theme }) => theme.primary + "1f"};
`;

const Description = styled.div`
	width: 100%;
	font-size: 15px;
	font-weight: 400;
	line-height: 1.65;
	color: ${({ theme }) => theme.text_secondary};
	@media only screen and (max-width: 768px) {
		font-size: 13px;
		line-height: 1.6;
	}
`;

// "9.14 CGPA" -> { value: "9.14", unit: "CGPA" };  "76.16%" -> { value: "76.16", unit: "%" }
const splitGrade = (grade) => {
	const match = String(grade).trim().match(/^([\d.]+)\s*(.*)$/);
	if (!match) return { value: grade, unit: "" };
	return { value: match[1], unit: match[2] || "score" };
};

const EducationCard = ({ education }) => {
	const grade = education.grade ? splitGrade(education.grade) : null;

	return (
		<Card>
			<Top>
				<Image src={education.img} alt="" loading="lazy" />
				<Body>
					<Name>{education.school}</Name>
					<Meta>
						<DegreeChip>{education.degree}</DegreeChip>
						<Year>{education.date}</Year>
					</Meta>
				</Body>
				{grade && (
					<GradeBadge>
						<GradeValue>{grade.value}</GradeValue>
						<GradeUnit>{grade.unit}</GradeUnit>
					</GradeBadge>
				)}
			</Top>
			{education.desc && (
				<>
					<Divider />
					<Description>
						<Span>{education.desc}</Span>
					</Description>
				</>
			)}
		</Card>
	);
};

export default EducationCard;
