export const downloadResume = async (): Promise<boolean> => {
  return new Promise((resolve) => {
    try {
      const resumePath = "/resume.pdf";
      const link = document.createElement("a");
      link.href = resumePath;
      link.download = "Heba_Ehab_CV.pdf";
      link.setAttribute("crossorigin", "anonymous");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      console.log("Resume download initiated");
      resolve(true);
    } catch (error) {
      console.error("Error downloading resume:", error);
      resolve(false);
    }
  });
};