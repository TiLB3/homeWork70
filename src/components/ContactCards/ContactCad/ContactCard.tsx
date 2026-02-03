import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Grid,
  Typography
} from "@mui/material";
import {useAppDispatch} from "../../../app/store/hooks/hooks.ts";
import {selectContact} from "../../../app/Features/contactSlice.ts";

interface Props {
  name: string;
  photo: string;
  phone: string;
  email: string;
  id: string;
}




const ContactCard: React.FC<Props> = ({name, photo,phone,email,id}) => {
  const dispatch = useAppDispatch();

  return (
    <Grid size={8}>
      <Card>
        <CardActionArea
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "left",
            padding: 2,
          }}
          onClick={() => dispatch(selectContact({name,photo,phone,email, id}))}
        >
          <CardMedia
            sx={{width: "25%", borderRadius: 3}}
            component="img"
            height="120"
            image={photo}
            alt={name}
          />
          <CardContent
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mr: 5,
              pr: 5
            }}
          >
            <Typography
              gutterBottom
              variant="h5"
              component="div"
            >
              {name}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>


    </Grid>
  );
};

export default ContactCard;