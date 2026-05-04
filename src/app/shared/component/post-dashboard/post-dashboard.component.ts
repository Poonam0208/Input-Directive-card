import { Component, OnInit } from "@angular/core";
import { Ipost } from "../../models/post";
import { PostData } from "../../const/post";


@Component({
    selector : 'app-post-dashboard',
    templateUrl : './post-dashboard.component.html',
    styleUrls : ['./post-dashboard.component.scss']
})

export class PostDashboardComponent implements OnInit {

    postsArr : Array<Ipost> = []
    constructor(){}

    ngOnInit(): void {
       //API call for Post-Data
       this.postsArr = PostData 
    }

    TrackByPostId(index : number , post : Ipost){
       return post.id
    }
}