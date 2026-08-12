import React, { useRef, useState } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { Alert, Snackbar } from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHub from "@mui/icons-material/GitHub";
import { Bio } from "../../data/constants";

const Container = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: center;
	position: relative;
	z-index: 1;
	align-items: center;
	background-color: ${({ theme }) => theme.card};
	box-shadow: 0px 4px 24px ${({ theme }) => theme.primary + 14};
	padding: 0px 30px;
	@media screen and (max-width: 640px) {
		padding: 0 16px;
	}
	@media (max-width: 960px) {
		padding: 0px;
	}
`;

const Wrapper = styled.div`
	position: relative;
	display: flex;
	justify-content: center;
	align-items: flex-start;
	flex-direction: row;
	width: 100%;
	max-width: 1350px;
	padding: 60px 0px 80px 0px;
	gap: clamp(40px, 8vw, 100px);
	color: ${({ theme }) => theme.text_primary};
	@media (max-width: 768px) {
		flex-direction: column;
		align-items: center;
		gap: 32px;
	}
`;

const Intro = styled.div`
	width: 95%;
	max-width: 460px;
	display: flex;
	flex-direction: column;
	margin-top: 28px;
	@media (max-width: 768px) {
		margin-top: 8px;
		padding: 0 32px;
	}
`;

const IntroHeading = styled.h2`
	font-size: 48px;
	font-weight: 600;
	line-height: 1.1;
	margin: 0 0 18px 0;
	color: ${({ theme }) => theme.text_primary};
	@media (max-width: 768px) {
		font-size: 36px;
		margin-bottom: 14px;
	}
`;

const Desc = styled.div`
	font-size: 16px;
	line-height: 1.65;
	max-width: 500px;
	color: ${({ theme }) => theme.text_secondary};
`;

const SocialMediaIcons = styled.div`
	display: flex;
	gap: 12px;
	margin-top: 24px;
`;

const SocialMediaIcon = styled.a`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 42px;
	height: 42px;
	border-radius: 50%;
	color: ${({ theme }) => theme.text_secondary};
	border: 1px solid ${({ theme }) => theme.primary + 33};
	transition: all 0.25s ease-in-out;

	&:hover {
		color: ${({ theme }) => theme.primary};
		border-color: ${({ theme }) => theme.primary};
		transform: translateY(-3px);
	}

	&:focus-visible {
		outline: 2px solid ${({ theme }) => theme.primary};
		outline-offset: 3px;
	}

	@media (prefers-reduced-motion: reduce) {
		transition: none;
		&:hover {
			transform: none;
		}
	}
`;

const ContactForm = styled.form`
	width: 95%;
	max-width: 560px;
	display: flex;
	flex-direction: column;
	padding: 28px;
	border-radius: 16px;
	background-color: ${({ theme }) => theme.card};
	border: 1px solid ${({ theme }) => theme.primary + 26};
	box-shadow: 0px 4px 24px ${({ theme }) => theme.primary + 14};
	margin-top: 28px;
	gap: 14px;
	@media (max-width: 768px) {
		margin-top: 0px;
		padding: 20px;
	}
`;

const FormTitle = styled.div`
	font-size: 13px;
	font-weight: 600;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: ${({ theme }) => theme.text_secondary};
	margin-bottom: 2px;
`;

const inputStyles = `
	flex: 1;
	background-color: transparent;
	outline: none;
	font-size: 16px;
	font-family: inherit;
	border-radius: 10px;
	padding: 13px 16px;
	transition: border-color 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
`;

const ContactInput = styled.input`
	${inputStyles}
	border: 1px solid ${({ theme }) => theme.primary + 33};
	color: ${({ theme }) => theme.text_primary};

	&::placeholder {
		color: ${({ theme }) => theme.text_secondary + 99};
	}

	&:focus {
		border-color: ${({ theme }) => theme.primary};
		box-shadow: 0 0 0 3px ${({ theme }) => theme.primary + "1f"};
	}
`;

const ContactInputMessage = styled.textarea`
	${inputStyles}
	border: 1px solid ${({ theme }) => theme.primary + 33};
	color: ${({ theme }) => theme.text_primary};
	resize: vertical;
	min-height: 110px;

	&::placeholder {
		color: ${({ theme }) => theme.text_secondary + 99};
	}

	&:focus {
		border-color: ${({ theme }) => theme.primary};
		box-shadow: 0 0 0 3px ${({ theme }) => theme.primary + "1f"};
	}
`;

const ContactButton = styled.button`
	width: 100%;
	text-align: center;
	background: ${({ theme }) => theme.gradient1};
	padding: 14px 16px;
	margin-top: 6px;
	border-radius: 12px;
	border: none;
	color: ${({ theme }) => theme.resumeBtnTextColor};
	font-size: 16px;
	font-weight: 600;
	font-family: inherit;
	cursor: pointer;
	transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out,
		opacity 0.2s ease-in-out;

	&:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow: 0px 8px 20px ${({ theme }) => theme.primary + 40};
	}

	&:focus-visible {
		outline: 2px solid ${({ theme }) => theme.primary};
		outline-offset: 3px;
	}

	&:disabled {
		opacity: 0.65;
		cursor: not-allowed;
	}

	@media (prefers-reduced-motion: reduce) {
		transition: none;
		&:hover:not(:disabled) {
			transform: none;
		}
	}
`;

const Contact = () => {
	const form = useRef();
	const [sending, setSending] = useState(false);
	const [toast, setToast] = useState({
		open: false,
		severity: "success",
		message: "",
	});

	const closeToast = () => setToast((t) => ({ ...t, open: false }));

	const handleSubmit = (e) => {
		e.preventDefault();

		const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
		const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
		const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

		// without these the request fails silently, so say so plainly
		if (!serviceId || !templateId || !publicKey) {
			setToast({
				open: true,
				severity: "error",
				message: "Contact form isn't configured yet — please reach me on LinkedIn.",
			});
			return;
		}

		setSending(true);
		emailjs.sendForm(serviceId, templateId, form.current, publicKey).then(
			() => {
				setSending(false);
				form.current.reset();
				setToast({
					open: true,
					severity: "success",
					message: "Message sent — I'll get back to you soon.",
				});
			},
			(error) => {
				setSending(false);
				console.error(error?.text || error);
				setToast({
					open: true,
					severity: "error",
					message: "Couldn't send that. Please try again or reach me on LinkedIn.",
				});
			}
		);
	};

	return (
		<Container id="contact">
			<Wrapper>
				<Intro>
					<IntroHeading>Let's Connect</IntroHeading>
					<Desc>
						I'm open to new roles and interesting problems, especially
						full-stack work, React Native, and anything involving AI agents or
						RAG systems. Send a project, a question, or just a hello — everything
						that lands here gets read.
					</Desc>
					<SocialMediaIcons>
						<SocialMediaIcon
							href={Bio.github}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="GitHub"
						>
							<GitHub />
						</SocialMediaIcon>
						<SocialMediaIcon
							href={Bio.twitter}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="Twitter"
						>
							<TwitterIcon />
						</SocialMediaIcon>
						<SocialMediaIcon
							href={Bio.linkedin}
							target="_blank"
							rel="noopener noreferrer"
							aria-label="LinkedIn"
						>
							<LinkedInIcon />
						</SocialMediaIcon>
					</SocialMediaIcons>
				</Intro>

				<ContactForm ref={form} onSubmit={handleSubmit}>
					<FormTitle>Send me a message</FormTitle>
					<ContactInput
						placeholder="Your Email"
						name="from_email"
						aria-label="Your email"
						required
						type="email"
					/>
					<ContactInput
						placeholder="Your Name"
						name="from_name"
						aria-label="Your name"
						required
					/>
					<ContactInput
						placeholder="Subject"
						name="subject"
						aria-label="Subject"
						required
					/>
					<ContactInputMessage
						placeholder="Message"
						rows="4"
						name="message"
						aria-label="Message"
					/>
					<ContactButton data-cursor="-inverse" type="submit" disabled={sending}>
						{sending ? "Sending…" : "Send"}
					</ContactButton>
				</ContactForm>

				<Snackbar
					open={toast.open}
					autoHideDuration={6000}
					onClose={closeToast}
					anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
				>
					<Alert
						onClose={closeToast}
						severity={toast.severity}
						variant="filled"
						sx={{ width: "100%" }}
					>
						{toast.message}
					</Alert>
				</Snackbar>
			</Wrapper>
		</Container>
	);
};

export default Contact;
