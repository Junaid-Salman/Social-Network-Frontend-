import React, { useState } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import { Box, Modal, Typography, Button, TextField } from '@mui/material';

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    borderRadius: 2,
    p: 4,
};

const EditComment = ({ oldContent, id, refreshComments }) => {

    const token = localStorage.getItem('token');
    const [open, setOpen] = useState(false);
    const [content, setContent] = useState(oldContent);

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const handleSave = () => {
        updateComment();
        handleClose();
    };
    

    const updateComment = async () => {

        try {
            console.log("Content to post:", content);

            const response = await fetch(`http://localhost:8090/comments/updateComment/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ content }),
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || "Comment Updated Successfully!");
                refreshComments(id, content);
            } else {
                alert(result.message || "Failed to update comment.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    };

    return (
        <>
            <div
                className="text-white hover:bg-white hover:text-purple-600 rounded-full p-1 cursor-pointer"
                onClick={handleOpen}
            >
                <EditIcon fontSize="small" />
            </div>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="edit-comment-title"
                aria-describedby="edit-comment-description"
            >
                <Box sx={style}>
                    <Typography id="edit-comment-title" variant="h6" component="h2">
                        Edit Comment
                    </Typography>

                    <TextField
                        id="edit-comment-description"
                        label="Comment"
                        variant="outlined"
                        fullWidth
                        multiline
                        rows={4}
                        sx={{ mt: 2 }}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />

                    <Box className='flex justify-between mt-3'>
                        <Button variant="outlined" color="secondary" onClick={handleClose}>
                            Cancel
                        </Button>
                        <Button variant="contained" color="primary" onClick={handleSave}>
                            Save
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </>
    );
};

export default EditComment;
