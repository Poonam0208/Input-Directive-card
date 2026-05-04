import { Component, Input, OnInit } from "@angular/core";
import { Ipost } from "../../models/post";
import { MatCardModule } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss'],
  standalone: true,  
  imports: [
    MatCardModule,
    MatButtonModule   
  ]
})
export class PostCardComponent implements OnInit {
  @Input() getPost!: Ipost;

  constructor(){}

  ngOnInit(): void {}
}