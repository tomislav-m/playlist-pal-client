import { Typography } from "@mui/material";

interface Props {
  title: string;
  eyebrow: string;
  description: string;
}

const Header = ({ title, eyebrow, description }: Props) => (
  <header className="page-heading">
    <span className="eyebrow">{eyebrow}</span>
    <Typography
      variant="h2"
      component="h1"
      sx={{ mt: 1.5, fontSize: { xs: "2.3rem", md: "3.4rem" } }}
    >
      {title}
    </Typography>
    <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 620 }}>
      {description}
    </Typography>
  </header>
);

export default Header;
