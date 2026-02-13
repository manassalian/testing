from fastapi import APIRouter,  Body
from typing import Optional
from ....config import get_settings
# TODO: Re-enable authentication after API integration testing
# from .deps import CurrentUser, get_db
from .deps import get_db
from fastapi.responses import StreamingResponse
import logging
import io
import csv

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/export", tags=["churn-prediction-export"])
settings = get_settings()

@router.post("/export_table")
async def export_data(
        # TODO: Re-enable - current_user: CurrentUser,
        data=Body(...),
        file_name: str = Body(...),
        random_str: Optional[str] = Body(None),
):


    try:
        file_name = file_name

        if isinstance(data, list) and all(isinstance(i, dict) for i in data):
            # If it's a list of dictionaries, use the keys from the first dictionary as the fieldnames

            fieldnames = data[0].keys()

        elif isinstance(data, dict):
            # If it's a single dictionary, use its keys as the fieldnames

            fieldnames = data.keys()
            # Convert the single dictionary into a list for consistency
            data = [data]
        else:
            raise ValueError(
                "Data must be either a dictionary or a list of dictionaries."
            )
            # Create CSV output in memory
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(data)

        # Rewind the buffer to the beginning
        output.seek(0)

        # Return the CSV as a StreamingResponse
        return StreamingResponse(
            output,
            media_type="text/csv",
            headers={"Content-Disposition": f'attachment; filename="{file_name}"'},
        )

    except Exception as e:
        print("Error exporting issues to CSV:", str(e))
        return {
            "status": 500,
            "message": "Failed To export to csv",
            "error": str(e),
        }, 500