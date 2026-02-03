import {
  Box, Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia, Grid, Modal,
  Typography
} from "@mui/material";
import {
  useAppDispatch,
  useAppSelector
} from "../../../app/store/hooks/hooks.ts";
import {getIsShowModal, showModal} from "../../../app/Features/contactSlice.ts";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';

interface Props {
  name: string;
  photo: string;
  phone: string;
  email: string;
}


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};

const ContactCard: React.FC<Props> = ({name, photo, phone, email}) => {
  const isShow = useAppSelector(getIsShowModal);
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
          onClick={() => dispatch(showModal(true))}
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

      <Modal
        open={isShow}
        onClose={() => dispatch(showModal(false))}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box sx={{textAlign: 'right',}}>
            <Button
              variant="contained"
              endIcon={<CloseIcon />}
            ></Button>
          </Box>
          <Box>
            <Box sx={{display: "flex", alignItems: "center", columnGap: 4}}>
              <Box>
                <img
                  src={photo}
                  alt={name}
                  style={{width: '100%'}}
                />
              </Box>
              <Box>
                <Typography
                  id="modal-modal-title"
                  variant="h3"
                  component="h2"
                >
                  {name}
                </Typography>

                <Box sx={{display: "flex", flexDirection: "column"}}>
                  <Typography
                    component="a"
                    variant="h6"
                    href={"/"}
                    sx={{mt: 2}}
                  >
                    {phone}
                  </Typography>

                  <Typography
                    component="a"
                    variant="h6"
                    href={"/"}
                  >
                    {email}
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                columnGap: 3,
                mt: 3
              }}
            >
              <Button
                variant="outlined"
                startIcon={<DeleteIcon />}
              >
                Delete
              </Button>
              <Button
                variant="contained"
                endIcon={<EditIcon />}
              >
                Edit
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </Grid>
  );
};

export default ContactCard;